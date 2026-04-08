import React, { useState, useRef } from 'react';
import { pipeline, env } from '@huggingface/transformers';
import PassportMaker from './PassportMaker';
import './BgRemover.css';

env.allowLocalModels = false;

const BgRemover = () => {
  const [file, setFile] = useState(null);
  const [originalImageUrl, setOriginalImageUrl] = useState(null);
  const [processedImageUrl, setProcessedImageUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [status, setStatus] = useState('');
  const [dragActive, setDragActive] = useState(false);
  const [showPassportMaker, setShowPassportMaker] = useState(false);
  
  const fileInputRef = useRef(null);

  const handleDrag = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  };

  const handleChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0]);
    }
  };

  const handleFile = (file) => {
    if (!file.type.match('image.*')) {
      alert("Please upload an image file.");
      return;
    }
    setFile(file);
    setOriginalImageUrl(URL.createObjectURL(file));
    setProcessedImageUrl(null);
    setStatus('');
  };

  const removeBackground = async () => {
    if (!originalImageUrl) return;
    setIsProcessing(true);
    setStatus('Loading model... (this may take a moment on first run)');
    
    try {
      // Note: Xenova/modnet works perfectly with the image-segmentation pipeline
      const segmenter = await pipeline('image-segmentation', 'Xenova/modnet');
      
      setStatus('Processing image...');
      
      // Load the image into an Image element for canvas processing
      const img = new Image();
      img.src = originalImageUrl;
      await new Promise(resolve => { img.onload = resolve; });

      // Run inference
      const result = await segmenter(originalImageUrl);
      
      // The result contains the mask. Let's log it for debugging
      console.log('Segmentation result:', result);
      
      // Wait, let's implement the canvas mask extraction right away or print result first
      // transformers.js briaai/RMBG-1.4 usually returns an array of objects or an object having mask as a RawImage.
      // Often, the result is in result[0].mask
      let maskImage;
      if (Array.isArray(result) && result[0] && result[0].mask) {
        maskImage = result[0].mask;
      } else if (result.mask) {
        maskImage = result.mask;
      } else {
        // sometimes it returns an object directly a PIL image format 
        maskImage = result;
      }

      // To render the output: 
      // Transformers.js provides toCanvas() on RawImage.
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth;
      canvas.height = img.naturalHeight;
      const ctx = canvas.getContext('2d');
      // Draw original image
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);

      if (maskImage && typeof maskImage.toCanvas === 'function') {
        const maskCanvas = maskImage.toCanvas();
        // Since mask might be resized, we draw it to a canvas of original size
        const tempCanvas = document.createElement('canvas');
        tempCanvas.width = canvas.width;
        tempCanvas.height = canvas.height;
        const tempCtx = tempCanvas.getContext('2d');
        tempCtx.drawImage(maskCanvas, 0, 0, canvas.width, canvas.height);
        const maskData = tempCtx.getImageData(0, 0, canvas.width, canvas.height);

        // Apply alpha channel from mask to original image
        for (let i = 0; i < imageData.data.length; i += 4) {
          // The mask data R component represents the alpha
          imageData.data[i + 3] = maskData.data[i]; 
        }
        ctx.putImageData(imageData, 0, 0);
        setProcessedImageUrl(canvas.toDataURL('image/png'));
        setStatus('Background removed successfully!');
      } else {
        setStatus('Error: Unrecognized model output format.');
        console.error('Invalid mask format', result);
      }
    } catch (error) {
      console.error(error);
      setStatus('Error processing image. See console.');
    } finally {
      setIsProcessing(false);
    }
  };

  if (showPassportMaker && processedImageUrl) {
    return <PassportMaker sourceImageUrl={processedImageUrl} onBack={() => setShowPassportMaker(false)} />;
  }

  return (
    <div className="glass-panel bg-remover-container">
      {!originalImageUrl ? (
        <div 
          className={`upload-zone ${dragActive ? "drag-active" : ""}`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current.click()}
        >
          <span className="upload-icon">☁️</span>
          <h2>Drag & Drop an image</h2>
          <p>or click to browse</p>
          <input 
            ref={fileInputRef}
            type="file" 
            className="file-input" 
            accept="image/*" 
            onChange={handleChange} 
            style={{ display: 'none' }}
          />
        </div>
      ) : (
        <div className="preview-container">
          <div className="images-grid">
            <div className="image-card">
              <h3>Original</h3>
              <img src={originalImageUrl} alt="Original" className="image-preview" />
            </div>
            <div className="image-card">
              <h3>Result</h3>
              {processedImageUrl ? (
                <img src={processedImageUrl} alt="Processed" className="image-preview transparent-bg" />
              ) : (
                <div className="image-preview transparent-bg" style={{display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#666'}}>
                  {isProcessing ? 'Processing...' : 'Waiting to process'}
                </div>
              )}
            </div>
          </div>
          
          <div className="status-message">
            {status}
          </div>
          
          <div className="actions">
            <button className="btn" onClick={() => {
              setOriginalImageUrl(null);
              setProcessedImageUrl(null);
              setFile(null);
              setStatus('');
            }} disabled={isProcessing}>
              Upload Another
            </button>
            {!processedImageUrl && (
              <button className="btn" onClick={removeBackground} disabled={isProcessing}>
                {isProcessing ? 'Removing...' : 'Remove Background'}
              </button>
            )}
            {processedImageUrl && (
              <>
                <button className="btn outline" onClick={() => setShowPassportMaker(true)}>
                  ✂️ Create Passport Layout
                </button>
                <a href={processedImageUrl} download="bg-removed.png" className="btn" style={{textDecoration: 'none'}}>
                  Download Transparent PNG
                </a>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default BgRemover;
