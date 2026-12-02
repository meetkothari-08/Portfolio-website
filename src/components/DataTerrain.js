import { useEffect, useRef } from "react";

// A perspective field of data points that rolls like terrain and ripples toward the cursor.
export default function DataTerrain() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;
    let frame = 0;
    let running = true;
    const mouse = { x: 0.5, y: 0.5, tx: 0.5, ty: 0.5, active: 0, targetActive: 0 };
    const ripples = [];

    const cols = window.innerWidth < 700 ? 46 : 78;
    const rows = window.innerWidth < 700 ? 30 : 44;

    function resize() {
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function onMove(event) {
      const rect = canvas.getBoundingClientRect();
      mouse.tx = (event.clientX - rect.left) / rect.width;
      mouse.ty = (event.clientY - rect.top) / rect.height;
      mouse.targetActive = mouse.ty > -0.1 && mouse.ty < 1.1 ? 1 : 0;
    }

    function onLeave() {
      mouse.targetActive = 0;
    }

    function onClick(event) {
      const rect = canvas.getBoundingClientRect();
      const y = (event.clientY - rect.top) / rect.height;
      if (y < 0 || y > 1) return;
      ripples.push({ x: (event.clientX - rect.left) / rect.width, y, born: performance.now() });
      if (ripples.length > 5) ripples.shift();
    }

    function draw(time) {
      const t = time * 0.00035;
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;
      mouse.active += (mouse.targetActive - mouse.active) * 0.05;

      ctx.clearRect(0, 0, width, height);
      const horizon = height * 0.3;
      const fov = height * 0.9;
      const camHeight = 1.25;
      // Gentle camera sway driven by the cursor.
      const sway = (mouse.x - 0.5) * 0.6;

      for (let r = 0; r < rows; r++) {
        const depth = 1.2 + (r / rows) * 9; // far rows have larger depth
        const z = 10.2 - depth;
        for (let c = 0; c < cols; c++) {
          const x = (c / (cols - 1) - 0.5) * 16 + sway * (z / 10);
          let y =
            Math.sin(x * 0.55 + t * 2.1) * 0.32 +
            Math.cos(z * 0.7 - t * 1.6) * 0.28 +
            Math.sin((x + z) * 0.3 + t) * 0.22;

          const sx = width / 2 + (x / z) * fov;
          const baseSy = horizon + (camHeight / z) * fov;

          // Cursor lift: points near the pointer rise like a peak in the data.
          const dx = (sx / width - mouse.x) * 1.6;
          const dy = baseSy / height - mouse.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          y += Math.exp(-dist * dist * 28) * 1.1 * mouse.active;

          for (const rp of ripples) {
            const age = (time - rp.born) / 1000;
            const rdx = (sx / width - rp.x) * 1.6;
            const rdy = baseSy / height - rp.y;
            const rd = Math.sqrt(rdx * rdx + rdy * rdy);
            const wave = Math.sin((rd - age * 0.45) * 40) * Math.exp(-Math.abs(rd - age * 0.45) * 18);
            y += wave * 0.55 * Math.max(0, 1 - age / 2.4);
          }

          const sy = horizon + ((camHeight - y) / z) * fov;
          if (sx < -10 || sx > width + 10 || sy < -10 || sy > height + 10) continue;

          const near = 1 - z / 10.2;
          const lift = Math.max(0, y - 0.35);
          const alpha = Math.min(1, 0.22 + near * 0.95) * (0.6 + Math.min(lift, 1) * 0.4);
          const size = 0.9 + near * 2.6 + lift * 1.2;
          // Lime for peaks, cyan for valleys.
          const mix = Math.min(1, Math.max(0, (y + 0.6) / 1.6));
          const rr = Math.round(118 + (184 - 118) * mix);
          const gg = Math.round(228 + (255 - 228) * mix);
          const bb = Math.round(247 + (99 - 247) * mix);
          ctx.fillStyle = `rgba(${rr},${gg},${bb},${alpha.toFixed(3)})`;
          ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
        }
      }

      while (ripples.length && time - ripples[0].born > 2400) ripples.shift();
      if (running && !reduceMotion) frame = requestAnimationFrame(draw);
    }

    resize();
    draw(performance.now());

    // Pause the animation while the hero is off-screen.
    const observer = new IntersectionObserver(([entry]) => {
      const visible = entry.isIntersecting;
      if (visible && !running && !reduceMotion) {
        running = true;
        frame = requestAnimationFrame(draw);
      } else if (!visible) {
        running = false;
        cancelAnimationFrame(frame);
      }
    });
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onClick, { passive: true });
    document.addEventListener("pointerleave", onLeave);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onClick);
      document.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="terrain" aria-hidden="true" />;
}
