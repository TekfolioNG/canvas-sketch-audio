const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false, // Set to true if you want motion later
};

const sketch = () => {
  return ({ context, width, height }) => {
    // Clear canvas
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Keep your 30° value
    const angle = math.degToRad(30);

    // Rectangle dimensions
    const w = width * 0.5;
    const h = height * 0.08;

    context.save();
    context.translate(width * 0.5, height * 0.5);

    // Apply a skew transform to create a parallelogram effect
    const skewX = Math.tan(angle); // horizontal skew
    context.transform(1, 0, skewX, 1, 0, 0);

    // Style and draw
    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

    context.beginPath();
    context.rect(-w / 2, -h / 2, w, h);
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
