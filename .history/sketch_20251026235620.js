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
    w = width * 0.6;
    h = height * 0.1;

    context.save();
    context.translate(x, y); // ✅ Correct spelling and syntax

    context.strokeStyle = "blue";
    context.lineWidth = 5;
    // context.strokeRect(-w / 2, -h / 2, w, h); // ✅ Center the rectangle
    context.beginPath();
    context.moveTo(-w / 2, h / 2);
    context.lineTo(-w / 2, -h / 2);
    context.lineTo(-w / 2, -h / 2);
    context.lineTo(-w / 2, -h / 2);
    context.closePath();
    context.restore();
  };
};

canvasSketch(sketch, settings);
