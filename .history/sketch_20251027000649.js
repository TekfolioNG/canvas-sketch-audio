const canvasSketch = require("canvas-sketch");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};

const sketch = () => {
  let x, y, w, h;

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    x = width * 0.5;
    y = height * 0.5;
    w = width * 0.5;
    h = height * 0.2;

    context.save();
    context.translate(x, y);
    context.translate(-w / 2, -h / 2);

    context.strokeStyle = "blue";
    context.lineWidth = 5;

    context.beginPath();
    context.moveTo(0, 0); // bottom-left
    context.lineTo(w, 0); // top-center
    context.lineTo(w, h); // bottom-right
    context.lineTo(0, h); // bottom-right
    context.closePath();
    context.stroke(); // actually draw the lines

    context.restore();
  };
};

canvasSketch(sketch, settings);
