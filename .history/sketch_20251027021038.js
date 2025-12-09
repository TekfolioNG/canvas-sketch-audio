const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false,
};

const sketch = () => {
  return ({ context, width, height }) => {
    // Clear canvas
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Parallelogram parameters
    const w = width * 0.5; // width
    const h = height * 0.08; // height
    const slant = width * 0.1; // horizontal skew (adjust this to taste)

    // Center position
    const cx = width * 0.5;
    const cy = height * 0.55; // slightly lower

    context.save();
    context.translate(cx, cy);

    // Style
    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;
    context.fillStyle = "rgba(100, 180, 255, 0.08)"; // optional light fill

    // Draw parallelogram
    context.beginPath();
    context.moveTo(-w / 2, -h / 2);
    context.lineTo(w / 2, -h / 2);
    context.lineTo(w / 2 + slant, h / 2);
    context.lineTo(-w / 2 + slant, h / 2);
    context.closePath();

    context.stroke();
    // context.fill(); // uncomment for subtle color fill

    context.restore();
  };
};

canvasSketch(sketch, settings);
