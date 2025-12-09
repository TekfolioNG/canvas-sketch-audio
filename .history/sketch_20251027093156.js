const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false,
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Rotation angle
    const angle = math.degToRad(30);

    const w = width * 0.7;
    const h = height * 0.08;

    const skew = h * 0.6;

    context.save();
    context.translate(width * 0.5, height * 0.5);
    context.rotate(angle);

    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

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

const drawSkewedRect = () => {};

canvasSketch(sketch, settings);
