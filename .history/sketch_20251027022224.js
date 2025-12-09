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

    // Rotate 45° to the RIGHT (towards 1–2 o’clock)
    const angle = math.degToRad(30);

    // Rectangle dimensions
    const w = width * 0.7; // longer width
    const h = height * 0.05; // thin height

    // Move to center and slightly downward
    context.save();
    context.translate(width * 0.5, height * 0.5); // moved down a bit
    context.rotate(angle);

    // Style and draw
    context.strokeStyle = "rgba(100, 180, 255, 0.9)"; // light blue tone
    context.lineWidth = 5;

    context.beginPath();
    context.rect(-w / 2, -h / 2, w, h);
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
