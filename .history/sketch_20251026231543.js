const canvasSketch = require("canvas-sketch");

const settings = {
  dimensions: [1080, 1080],
  animate: true,
};

const sketch = () => {
  return ({ context, width, height, time }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    // 👇 make x move left-right smoothly using sine wave
    const xOffset = Math.sin(time) * 100; // oscillates between -100 and +100
    const baseX = 200 + xOffset;
    const baseY = 200;

    context.lineWidth = 10;
    context.strokeStyle = "black";
    context.fillStyle = "black";

    // Wall
    context.strokeRect(baseX, baseY, 150, 110);

    // Door
    context.fillRect(baseX + 55, baseY + 50, 40, 60);

    // Roof
    context.beginPath();
    context.moveTo(baseX - 25, baseY);
    context.lineTo(baseX + 75, baseY - 80);
    context.lineTo(baseX + 175, baseY);
    context.closePath();
    context.stroke();
  };
};

canvasSketch(sketch, settings);
