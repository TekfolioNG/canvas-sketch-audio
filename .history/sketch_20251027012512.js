const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};

const sketch = () => {
  let x, y, w, h;
  let radius, angle;

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    radius = 200;
    angle = math.degToRad(90);

    x = width * 0.5;
    y = height * 0.5;
    w = width * 0.6;
    h = height * 0.1;

    context.save();
    context.translate(x - w / 2, y - h / 2);

    context.strokeStyle = "blue";

    x = Math.cos(angle) * radius;
    y = Math.sin(angle) * radius;

    context.beginPath();
    context.moveTo(0, 0);
    context.lineTo(x, y);
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
