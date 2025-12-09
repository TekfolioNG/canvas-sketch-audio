const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false,
};

// ✅ Helper function
const drawSkewedRect = ({ context, x, y, w, h, angleDeg, skewFactor }) => {
  const angle = math.degToRad(angleDeg);
  const skew = h * skewFactor;

  context.save();
  context.translate(x, y);
  context.rotate(angle);

  context.beginPath();
  context.moveTo(-w / 2 - skew / 2, -h / 2); // top-left
  context.lineTo(w / 2 - skew / 2, -h / 2); // top-right
  context.lineTo(w / 2 + skew / 2, h / 2); // bottom-right
  context.lineTo(-w / 2 + skew / 2, h / 2); // bottom-left
  context.closePath();
  context.stroke();

  context.restore();
};

const sketch = () => {
  return ({ context, width, height }) => {
    // Background
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Stroke settings
    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

    // ✅ Draw one parallelogram centered
    drawSkewedRect({
      context,
      x: width * 0.5,
      y: height * 0.5,
      w: width * 0.7,
      h: height * 0.08,
      angleDeg: 30,
      skewFactor: 0.6,
    });
  };
};

canvasSketch(sketch, settings);
