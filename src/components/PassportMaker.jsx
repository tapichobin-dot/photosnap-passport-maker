import React, { useState, useEffect, useRef } from 'react';
import { jsPDF } from 'jspdf';
import './PassportMaker.css';

const PRESETS = {
  US: { label: 'US (2x2 inch)', widthMm: 51, heightMm: 51, ratio: 1 },
  IN: { label: 'India/UK (35x45 mm)', widthMm: 35, heightMm: 45, ratio: 35/45 },
  CN: { label: 'China (33x48 mm)', widthMm: 33, heightMm: 48, ratio: 33/48 }
};

const A4_WIDTH_MM = 210;
const A4_HEIGHT_MM = 297;
const DPI = 300;
const MM_TO_PX = DPI / 25.4;

const PassportMaker = ({ sourceImageUrl, onBack }) => {
  const [activePreset, setActivePreset] = useState('IN');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [wholeImageUrl, setWholeImageUrl] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [layoutGrid, setLayoutGrid] = useState([]);

  const activeImage = wholeImageUrl;

  useEffect(() => {
    processImage();
  }, [sourceImageUrl, activePreset, bgColor]);

  const processImage = async () => {
    if (!sourceImageUrl) return;
    setIsProcessing(true);
    
    try {
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = sourceImageUrl;
      await new Promise(resolve => { img.onload = resolve; });

      const preset = PRESETS[activePreset];
      
      const canvasWhole = document.createElement('canvas');
      canvasWhole.width = preset.widthMm * MM_TO_PX;
      canvasWhole.height = preset.heightMm * MM_TO_PX;
      const ctxWhole = canvasWhole.getContext('2d');
      ctxWhole.fillStyle = bgColor;
      ctxWhole.fillRect(0, 0, canvasWhole.width, canvasWhole.height);
      const scale = Math.min(canvasWhole.width / img.naturalWidth, canvasWhole.height / img.naturalHeight);
      const sw = img.naturalWidth * scale;
      const sh = img.naturalHeight * scale;
      const sx = (canvasWhole.width - sw) / 2;
      const sy = (canvasWhole.height - sh) / 2;
      ctxWhole.drawImage(img, 0, 0, img.naturalWidth, img.naturalHeight, sx, sy, sw, sh);
      setWholeImageUrl(canvasWhole.toDataURL('image/jpeg', 1.0));
      
      computeLayout(preset);
    } catch(e) {
      console.error(e);
      alert('Error cropping image. Make sure face is clear.');
    } finally {
      setIsProcessing(false);
    }
  };

  const computeLayout = (preset) => {
    const marginMm = 10;
    const spacingMm = 5;
    
    const availableWidth = A4_WIDTH_MM - (marginMm * 2);
    const availableHeight = A4_HEIGHT_MM - (marginMm * 2);
    
    const cols = Math.floor((availableWidth + spacingMm) / (preset.widthMm + spacingMm));
    const rows = Math.floor((availableHeight + spacingMm) / (preset.heightMm + spacingMm));
    
    const grid = [];
    for(let r=0; r<rows; r++) {
      for(let c=0; c<cols; c++) {
        grid.push({
          id: `${r}-${c}`,
          active: true,
          x: marginMm + (c * (preset.widthMm + spacingMm)),
          y: marginMm + (r * (preset.heightMm + spacingMm)),
          w: preset.widthMm,
          h: preset.heightMm
        });
      }
    }
    setLayoutGrid(grid);
  };

  const toggleSlot = (id) => {
    setLayoutGrid(prev => prev.map(slot => 
      slot.id === id ? { ...slot, active: !slot.active } : slot
    ));
  };

  const handleDownloadPDF = () => {
    if (!activeImage) return;
    const doc = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4'
    });

    const activeSlots = layoutGrid.filter(s => s.active);
    
    activeSlots.forEach(slot => {
      doc.addImage(activeImage, 'JPEG', slot.x, slot.y, slot.w, slot.h);
      doc.setDrawColor(200);
      doc.setLineWidth(0.1);
      doc.rect(slot.x, slot.y, slot.w, slot.h);
    });

    doc.save('passport_photos.pdf');
  };



  return (
    <div className="passport-maker glass-panel">
      <div className="maker-header">
        <h2>Passport Photo Maker</h2>
        <button className="btn outline" onClick={onBack}>← Back</button>
      </div>
      
      <div className="controls-row">
        <label>
          Country / Size:
          <select value={activePreset} onChange={e => setActivePreset(e.target.value)}>
            {Object.entries(PRESETS).map(([key, val]) => (
              <option key={key} value={key}>{val.label}</option>
            ))}
          </select>
        </label>
        
        <label>
          Background:
          <input type="color" value={bgColor} onChange={e => setBgColor(e.target.value)} />
        </label>
      </div>

      {isProcessing && <div className="processing-status" style={{color: 'gold'}}>Processing layout...</div>}
      
      <div className="preview-panels">
        <div className="single-preview">
          <h3>Whole Picture Fit</h3>
          {activeImage && <img src={activeImage} alt="Crop" className="cropped-img" style={{aspectRatio: PRESETS[activePreset].ratio}} />}
        </div>
        
        <div className="a4-preview">
          <h3>A4 Sheet (Click to delete photos)</h3>
          <div className="a4-container">
             {layoutGrid.map(slot => (
               <div 
                 key={slot.id} 
                 className={`layout-slot ${slot.active ? 'active' : 'inactive'}`}
                 style={{
                   left: `${(slot.x / A4_WIDTH_MM) * 100}%`,
                   top: `${(slot.y / A4_HEIGHT_MM) * 100}%`,
                   width: `${(slot.w / A4_WIDTH_MM) * 100}%`,
                   height: `${(slot.h / A4_HEIGHT_MM) * 100}%`,
                 }}
                 onClick={() => toggleSlot(slot.id)}
               >
                 {slot.active && activeImage && <img src={activeImage} alt="slot" />}
                 {!slot.active && <span className="deleted-mark">✕</span>}
               </div>
             ))}
          </div>
        </div>
      </div>
      
      <div className="actions" style={{display: 'flex', gap: '1rem'}}>
        <button className="btn outline" onClick={handleDownloadPDF} disabled={!activeImage}>Download Default PDF</button>
      </div>
    </div>
  );
};
export default PassportMaker;
