import { useEffect, useRef } from "react";

const REACH = 150; // px around the cursor that moves
const COLORS = ["#1273BA", "#419BCF", "#6FC3E3"];

// Same circle as the glow in Arc.jsx: radius 1500, crest at y 160, in a 1600 wide viewBox
const arcY = (x, width) => {
  const scale = width / 1600;
  return (1660 - Math.sqrt(1500 ** 2 - (x / scale - 800) ** 2)) * scale;
};

const point = (x, y) => ({ x, y, dx: 0, dy: 0, vx: 0, vy: 0 });

// The arc line and the dust around it. Both give way to the cursor and spring back.
function ArcCanvas() {
  const ref = useRef(null);

  useEffect(() => {
    const canvas = ref.current;
    const stage = canvas.closest(".arc-stage");
    const ctx = canvas.getContext("2d");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let line = [];
    let dust = [];
    let width = 0;
    let gradient;
    let pointer = null;
    let frame = 0;

    const draw = () => {
      ctx.clearRect(0, 0, width, canvas.clientHeight);
      ctx.globalAlpha = 1;
      ctx.strokeStyle = gradient;
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      line.forEach((p) => ctx.lineTo(p.x + p.dx, p.y + p.dy));
      ctx.stroke();
      dust.forEach((p) => {
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x + p.dx, p.y + p.dy, p.size, p.size);
      });
    };

    const pushDust = (p) => {
      const x = p.x + p.dx - pointer.x;
      const y = p.y + p.dy - pointer.y;
      const distance = Math.hypot(x, y) || 1;
      if (distance < REACH) {
        const push = (1 - distance / REACH) ** 2 * 5;
        p.vx += (x / distance) * push;
        p.vy += (y / distance) * push;
      }
    };

    // the whole bend goes one way, like a plucked string, so the line stays smooth
    const pushLine = (p) => {
      const x = Math.abs(p.x - pointer.x) / (REACH * 1.4);
      const gap = arcY(pointer.x, width) - pointer.y;
      const y = Math.abs(gap) / REACH;
      if (x < 1 && y < 1) p.vy += (gap < 0 ? -1 : 1) * (1 - x * x) ** 2 * (1 - y) * 2;
    };

    const spring = (p) => {
      p.vx = (p.vx - p.dx * 0.04) * 0.86;
      p.vy = (p.vy - p.dy * 0.04) * 0.86;
      p.dx += p.vx;
      p.dy += p.vy;
      return Math.abs(p.vx) + Math.abs(p.vy) > 0.02;
    };

    // runs only while something moves
    const tick = () => {
      let moving = false;
      if (pointer) {
        line.forEach(pushLine);
        dust.forEach(pushDust);
      }
      for (const p of line) moving = spring(p) || moving;
      for (const p of dust) moving = spring(p) || moving;
      draw();
      frame = moving ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      frame ||= requestAnimationFrame(tick);
    };

    const build = () => {
      width = canvas.clientWidth;
      const ratio = Math.min(window.devicePixelRatio, 2);
      canvas.width = width * ratio;
      canvas.height = canvas.clientHeight * ratio;
      ctx.scale(ratio, ratio);
      gradient = ctx.createLinearGradient(width / 8, 0, (width * 7) / 8, 0);
      gradient.addColorStop(0, COLORS[0]);
      gradient.addColorStop(1, COLORS[2]);

      line = [];
      for (let x = 0; x <= width; x += 6) line.push(point(x, arcY(x, width)));
      dust = Array.from({ length: Math.round(width * 1.1) }, () => {
        const x = Math.random() * width;
        // three randoms added up: dense near the line, thin further away
        const spread = (Math.random() + Math.random() + Math.random() - 1.5) * 70;
        return {
          ...point(x, arcY(x, width) + spread),
          size: Math.random() < 0.2 ? 2 : 1.2,
          alpha: 0.25 + Math.random() * 0.6,
          color: COLORS[Math.floor((x / width) * 2.99)],
        };
      });
      draw();
    };

    const onMove = (event) => {
      const box = canvas.getBoundingClientRect();
      pointer = { x: event.clientX - box.left, y: event.clientY - box.top };
      stage.style.setProperty("--shift-x", event.clientX / window.innerWidth - 0.5);
      stage.style.setProperty("--shift-y", event.clientY / window.innerHeight - 0.5);
      wake();
    };
    const onLeave = () => {
      pointer = null;
      wake();
    };

    const observer = new ResizeObserver(build);
    observer.observe(canvas);
    if (!still) {
      stage.addEventListener("pointermove", onMove);
      stage.addEventListener("pointerleave", onLeave);
    }
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      stage.removeEventListener("pointermove", onMove);
      stage.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={ref} />;
}

export default ArcCanvas;
