const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");
const random = require("canvas-sketch-util/random");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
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

  context.save();

  context.translate(x, y);
  context.rotate(angleRad);

  context.beginPath();
  context.moveTo(-w / 2 - skew / 2, -h / 2);
  context.lineTo(w / 2 - skew / 2, -h / 2);
  context.lineTo(w / 2 + skew / 2, h / 2);
  context.lineTo(-w / 2 + skew / 2, h / 2);
  context.closePath();
  context.stroke();

  context.restore();
};

const sketch = () => {
  const num = 20;
  const angle = -30; // Changed to negative to point upward-right

  // Create stable rectangles outside the render function
  const rects = [];

  for (let i = 0; i < num; i++) {
    const x = random.range(0, 1080);
    const y = random.range(0, 1080);
    const w = random.range(200, 600);
    const h = random.range(40, 200);
    const color = `rgb(${random.range(0, 255)}, ${random.range(
      0,
      255
    )}, ${random.range(0, 255)})`;
    const vx = random.range(-0.5, 0.5); // velocity x
    const vy = random.range(-0.5, 0.5); // velocity y

    rects.push({ x, y, w, h, color, vx, vy });
  }

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    context.lineWidth = 5;

    // Draw and update each rectangle
    rects.forEach((rect) => {
      // Update position
      rect.x += rect.vx;
      rect.y += rect.vy;

      // Wrap around screen edges
      if (rect.x > width) rect.x = 0;
      if (rect.x < 0) rect.x = width;
      if (rect.y > height) rect.y = 0;
      if (rect.y < 0) rect.y = height;

      // Set color and draw
      context.strokeStyle = rect.color;

      drawSkewedRect({
        context,
        w: rect.w,
        h: rect.h,
        angle,
        x: rect.x,
        y: rect.y,
      });
    });
  };
};

canvasSketch(sketch, settings);
