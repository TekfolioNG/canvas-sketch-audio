const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false, // change to true if you want it rotating later
};

const sketch = () => {
  return ({ context, width, height }) => {
    // Clear canvas
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Rotation angle (45° to the RIGHT)
    const angle = math.degToRad(45);

    // Rectangle dimensions (longer + thinner)
    const w = width * 0.7; // wider
    const h = height * 0.05; // thinner

    // Move origin to center
    context.save();
    context.translate(width * 0.5, height * 0.5);
    context.rotate(angle);

    // Style and draw
    context.strokeStyle = "blue";
    context.lineWidth = 5;

    context.beginPath();
    context.rect(-w / 2, -h / 2, w, h);
    context.stroke();

    context.restore();
  };
};

canvasSketch(sketch, settings);
