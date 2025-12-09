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

    // Rotation angle (keep as is)
    const angle = math.degToRad(30);

    // Rectangle dimensions (unchanged)
    const w = width * 0.7;
    const h = height * 0.08;

    // Parallelogram skew offset
    const skew = h * 0.6; // adjust 0.6 to control slant (try 0.3–0.8)

    // Center and rotate like before
    context.save();
    context.translate(width * 0.5, height * 0.5);
    context.rotate(angle);

    // Style
    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

    // Draw a parallelogram manually (instead of rect)
    context.beginPath();
    context.moveTo(-w / 2 - skew / 2, -h / 2); // top-left
    context.lineTo(w / 2 - skew / 2, -h / 2); // top-right
    context.lineTo(w / 2 + skew / 2, h / 2); // bottom-right
    context.lineTo(-w / 2 + skew / 2, h / 2); // bottom-left
    context.closePath();
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
