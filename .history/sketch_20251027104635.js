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
  const num = 50; // Increased from 20 to 50
  const angle = -30;

  // Create stable rectangles outside the render function
  const rects = [];

  for (let i = 0; i < num; i++) {
    const x = random.range(-200, width + 200);
    const y = random.range(-200, height + 200);
    const w = random.range(300, 700); // Increased size
    const h = random.range(60, 150); // Increased size
    const color = `rgba(${random.range(0, 255)}, ${random.range(
      0,
      255
    )}, ${random.range(0, 255)}, 0.9)`; // More opaque

    // Determine direction: move right or left along the angled line
    const direction = random.value() > 0.5 ? 1 : -1;
    const speed = random.range(0.3, 1.5);

    // Move along the angle direction (right-up or left-down)
    const vx = Math.cos(math.degToRad(angle)) * speed * direction;
    const vy = Math.sin(math.degToRad(angle)) * speed * direction;

    rects.push({ x, y, w, h, color, vx, vy });
  }

  return ({ context, width, height }) => {
    // Dark background
    context.fillStyle = "#1a1a1a";
    context.fillRect(0, 0, width, height);

    // Draw and update each rectangle
    rects.forEach((rect) => {
      // Update position along the angled line
      rect.x += rect.vx;
      rect.y += rect.vy;

      // Wrap around screen edges
      if (rect.x > width + 400) rect.x = -400;
      if (rect.x < -400) rect.x = width + 400;
      if (rect.y > height + 400) rect.y = -400;
      if (rect.y < -400) rect.y = height + 400;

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
