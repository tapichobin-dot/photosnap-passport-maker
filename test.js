import { pipeline, env } from '@huggingface/transformers';
env.allowLocalModels = false;

async function test() {
  try {
    console.log("Loading modnet...");
    const segmenter = await pipeline('image-segmentation', 'Xenova/modnet');
    console.log("Modnet Segmenter loaded successfully");
  } catch (e) {
    console.error("Error loading segmenter:", e);
  }
}
test();
