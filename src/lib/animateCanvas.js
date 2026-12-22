// Keep decorative canvases idle outside the viewport and cap drawing at 30 fps.
export function animateCanvas(canvas, draw) {
  const interval = 1000 / 30;
  let frame;
  let lastDraw = -Infinity;

  function tick(now) {
    if (now - lastDraw >= interval - 1) {
      draw(now);
      lastDraw = now;
    }
    frame = requestAnimationFrame(tick);
  }

  const observer = new IntersectionObserver(([entry]) => {
    cancelAnimationFrame(frame);
    if (entry.isIntersecting) frame = requestAnimationFrame(tick);
  });
  observer.observe(canvas);

  return () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  };
}
