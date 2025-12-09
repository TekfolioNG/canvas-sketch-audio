const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false, // change to true if you plan to animate later
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    const angle = math.degToRad(-45); // rotate 45° to the left (negative angle)
    const w = width * 0.4;
    const h = height * 0.1;

    context.save();
    context.translate(width * 0.5, height * 0.5); // move to center
    context.rotate(angle); // apply rotation

    context.strokeStyle = "blue";
    context.lineWidth = 5;

    // draw rectangle centered
    context.beginPath();
    context.rect(-w / 2, -h / 2, w, h);
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
