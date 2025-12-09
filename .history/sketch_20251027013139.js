const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};

const sketch = () => {
  let x, y, w, h;
  let angle, rx, ry;

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    angle = math.degToRad(45);

    context.save();
    context.translate(x - w / 2, y - h / 2);

    rx = Math.cos(angle) * w;
    ry = Math.sin(angle) * w;

    context.strokeStyle = "blue";

    context.restore();
  };
};

canvasSketch(sketch, settings);
