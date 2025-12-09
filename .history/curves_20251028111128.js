const sketch = ({ canvas }) => {
  const points = [
    new Point({ x: 200, y: 540 }),
    new Point({ x: 400, y: 300, control: true }),
    new Point({ x: 880, y: 540 }),
  ];

  let activePoint = null;

  const onMouseDown = (e) => {
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    // Check if clicking on a point
    points.forEach((point) => {
      const dist = Math.hypot(point.x - x, point.y - y);
      if (dist < 20) {
        // Hit detection radius
        activePoint = point;
      }
    });

    if (activePoint) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
    }
  };

  const onMouseMove = (e) => {
    if (!activePoint) return;

    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    activePoint.x = x;
    activePoint.y = y;
  };

  const onMouseUp = () => {
    activePoint = null;
    window.removeEventListener("mousemove", onMouseMove);
    window.removeEventListener("mouseup", onMouseUp);
  };

  canvas.addEventListener("mousedown", onMouseDown);

  return ({ context, width, height }) => {
    context.fillStyle = "white";
    context.fillRect(0, 0, width, height);

    context.beginPath();
    context.moveTo(points[0].x, points[0].y);
    context.quadraticCurveTo(
      points[1].x,
      points[1].y,
      points[2].x,
      points[2].y
    );
    context.stroke();

    points.forEach((point) => {
      point.draw(context);
    });
  };
};
