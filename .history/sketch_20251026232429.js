const canvasSketch = require("canvas-sketch");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};

const sketch = () => {
  let x, y, w, h;

  return ({ context, width, height, time }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    x = width * 0.5;
    y = height * 0.5;
    w = weight * 0.6;
    h = height * 0.1;

    context.strokeStyle = "blue";
    context.strokeRect(10, 10, 100, 100);
  };
};

canvasSketch(sketch, settings);
