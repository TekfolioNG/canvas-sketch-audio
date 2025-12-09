const canvasSketch = require("canvas-sketch");

const settings = {
  dimensions: [1080, 1080],
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    context.beginPath();
    context.moveTo(200, 540);
    context.quadraticCurveTo(400, 300, 880, 540);
    context.stroke();
  };
};

canvasSketch(sketch, settings);

class Point {
  constructor({ x, y, control = false }) {
    this.x = x;
    this.y = y;
    this.control - control;
  }

  draw(context) {
    context.save();
    context.translate(this.x, this.y);
    context.beginPath();
    context.arc(50, 20, 5, 0, 2 * Math.PI); // Start point
    context.arc(50, 100, 5, 0, 2 * Math.PI); // End point
    context.fill();
    context.restore();
  }
}
