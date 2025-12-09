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
  const num = 20;
  const angle = -30;

  // Create stable rectangles outside the render function
  const rects = [];

  for (let i = 0; i < num; i++) {
    const x = random.range(0, width);
    const y = random.range(0, height);
    const w = random.range(200, 600);
    const h = random.range(40, 200);
    const color = `rgba(${random.range(0, 255)}, ${random.range(
      0,
      255
    )}, ${random.range(0, 255)}, 0.8)`;

    // Determine direction: move right or left along the angled line
    const direction = random.value() > 0.5 ? 1 : -1;
    const speed = random.range(0.5, 2);

    // Move along the angle direction (right-up or left-down)
    const vx = Math.cos(math.degToRad(angle)) * speed * direction;
    const vy = Math.sin(math.degToRad(angle)) * speed * direction;

    rects.push({ x, y, w, h, color, vx, vy });
  }

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // Draw and update each rectangle
    rects.forEach((rect) => {
      // Update position along the angled line
      rect.x += rect.vx;
      rect.y += rect.vy;

      // Wrap around screen edges
      if (rect.x > width + 300) rect.x = -300;
      if (rect.x < -300) rect.x = width + 300;
      if (rect.y > height + 300) rect.y = -300;
      if (rect.y < -300) rect.y = height + 300;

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
