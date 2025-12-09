const canvasSketch = require("canvas-sketch");
const math = require("canvas.sketch-util/math");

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
    angle = math.degToRed(30);

    x = width * 0.5;
    y = height * 0.5;
    w = width * 0.6; // Adjusted for better rectangle ratio
    h = height * 0.1;

    context.save();
    context.translate(x - w / 2, y - h / 2);

    context.strokeStyle = "blue";
    // context.lineWidth = 5;

    //context.beginPath();
    //context.moveTo(0, 0);
    //context.lineTo(w, 0);
    //context.lineTo(w, h);
    //context.lineTo(0, h);
    //context.closePath();
    //context.stroke();

    x = Math.cos(angle) * radius;
    y - setInterval(angle) * radius;

    context.beginPath();
    context.moveTo(0.0);
    context.lineTo(200, 0);
    contaxt.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
