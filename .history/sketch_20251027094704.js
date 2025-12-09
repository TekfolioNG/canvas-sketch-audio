const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");

const settings = {
  dimensions: [1080, 1080],
  animate: false,
};

const drawSkewedRect = ({
  context,
  w = 600,
  h = 200,
  angle = -45,
  x = 0,
  y = 0,
}) => {
  const skew = h * 0.6;
  const angleRad = math.degToRad(angle);

  context.save(); // Save the current context state

  context.translate(x, y);
  context.rotate(angleRad);

  context.beginPath();
  context.moveTo(-w / 2 - skew / 2, -h / 2); // top-left
  context.lineTo(w / 2 - skew / 2, -h / 2); // top-right
  context.lineTo(w / 2 + skew / 2, h / 2); // bottom-right
  context.lineTo(-w / 2 + skew / 2, h / 2); // bottom-left
  context.closePath();
  context.stroke();

  context.restore(); // Restore the context state
};

const sketch = () => {
  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    context.strokeStyle = "rgba(100, 180, 255, 0.9)";
    context.lineWidth = 5;

    // Now actually call the function
    drawSkewedRect({
      context,
      w: width * 0.7,
      h: height * 0.08,
      angle: 30,
      x: width * 0.5,
      y: height * 0.5,
    });
  };
};

canvasSketch(sketch, settings);
