import { useEffect } from 'react';

export function CustomCursor() {
  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!fine || reduce) return undefined;

    const dot = document.createElement('div');
    const ring = document.createElement('div');
    dot.className = 'cursor-dot';
    ring.className = 'cursor-ring';
    document.body.append(dot, ring);
    document.documentElement.classList.add('has-custom-cursor');

    let mouseX = 0;
    let mouseY = 0;
    let ringX = 0;
    let ringY = 0;
    let frame;

    const animate = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      ring.style.transform = `translate3d(${ringX}px,${ringY}px,0) translate(-50%,-50%)`;
      frame = Math.abs(mouseX - ringX) + Math.abs(mouseY - ringY) > 0.1
        ? requestAnimationFrame(animate)
        : undefined;
    };

    const move = (event) => {
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px,${mouseY}px,0) translate(-50%,-50%)`;
      document.documentElement.classList.add('cursor-ready');
      if (!frame) frame = requestAnimationFrame(animate);
    };
    const over = (event) => {
      const interactive = event.target.closest?.('a, button, [role="button"], [data-interactive]');
      ring.classList.toggle('is-hovering', Boolean(interactive));
      ring.classList.toggle('is-light', Boolean(event.target.closest?.('[data-cursor-light]')));
      dot.classList.toggle('is-light', Boolean(event.target.closest?.('[data-cursor-light]')));
    };

    document.addEventListener('mousemove', move, { passive: true });
    document.addEventListener('mouseover', over, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener('mousemove', move);
      document.removeEventListener('mouseover', over);
      document.documentElement.classList.remove('has-custom-cursor', 'cursor-ready');
      dot.remove();
      ring.remove();
    };
  }, []);

  return null;
}
