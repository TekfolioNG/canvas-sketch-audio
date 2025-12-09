const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");
const random = require("canvas-sketch-util/random");

const settings = {
  dimensions: [1080, 1080],
  animate: false,
};

const drawSkewedRect = ({
  context,
  w = 600,
  h = 200,
  angle = -120,
  x = 0,
  y = 0,
}) => {
  const skew = h * 0.6;
  const angleRad = math.degToRad(angle);

  context.save();

  context.translate(x, y);
  context.rotate(angleRad);

  context.beginPath();
  context.moveTo(-w / 2 - skew / 2, -h / 2);
  context.lineTo(w / 2 - skew / 2, -h / 2);
  context.lineTo(w / 2 + skew / 2, h / 2);
  context.lineTo(-w / 2 + skew / 2, h / 2);
  context.closePath();
  context.stroke();

  context.restore();
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

    const num = 20;
    const angle = 30;

    for (let i = 0; i < num; i++) {
      const x = random.range(0, width);
      const y = random.range(0, height);
      const w = random.range(200, 600);
      const h = random.range(40, 200);

      drawSkewedRect({
        context,
        w,
        h,
        angle,
        x,
        y,
      });
    }
  };
};

canvasSketch(sketch, settings);
