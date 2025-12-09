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

    // Parallelogram setup
    const w = width * 0.5; // width
    const h = height * 0.08; // height
    const angle = math.degToRad(90); // slant angle
    const slant = Math.tan(angle) * h; // horizontal offset based on angle

    // Center position
    const cx = width * 0.5;
    const cy = height * 0.55;

    context.save();
    context.translate(cx, cy);

    // Style
    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;
    context.fillStyle = "rgba(100, 180, 255, 0.08)";

    // Draw left-leaning parallelogram
    context.beginPath();
    context.moveTo(-w / 2, -h / 2);
    context.lineTo(w / 2, -h / 2);
    context.lineTo(w / 2 - slant, h / 2);
    context.lineTo(-w / 2 - slant, h / 2);
    context.closePath();

    context.stroke();
    // context.fill(); // optional fill

    context.restore();
  };
};

canvasSketch(sketch, settings);
