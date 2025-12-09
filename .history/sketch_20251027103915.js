const canvasSketch = require("canvas-sketch");
const math = require("canvas-sketch-util/math");
const random = require("canvas-sketch-util/random");

const settings = {
  dimensions: [1920, 1080],
  animate: true,
  // Make it responsive
  scaleToView: true,
  pixelsPerInch: 300,
};

const drawSkewedRect = ({
  context,
  w = 600,
  h = 200,
  angle = -45,
  x = 0,
  y = 0,
  fill = true,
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

  if (fill) {
    context.fill();
  } else {
    context.stroke();
  }

  context.restore();
};

const sketch = ({ width, height }) => {
  const num = 20;
  const angle = -30;

  // Create stable rectangles outside the render function
  const rects = [];

  for (let i = 0; i < num; i++) {
    const x = random.range(0, width);
    const y = random.range(0, height);
    const w = random.range(width * 0.1, width * 0.3);
    const h = random.range(height * 0.04, height * 0.15);
    const color = `rgba(${random.range(0, 255)}, ${random.range(
      0,
      255
    )}, ${random.range(0, 255)}, 0.8)`;
    const vx = random.range(-0.5, 0.5);
    const vy = random.range(-0.5, 0.5);

    rects.push({ x, y, w, h, color, vx, vy });
  }

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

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

      // Set color and draw filled
      context.fillStyle = rect.color;

      drawSkewedRect({
        context,
        w: rect.w,
        h: rect.h,
        angle,
        x: rect.x,
        y: rect.y,
        fill: true,
      });
    });
  };
};

canvasSketch(sketch, settings);
