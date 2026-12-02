import { useEffect, useState } from "react";

const GLYPHS = "01<>/{}[]#%&*+=?";

// Cycles through words, decoding each one from random characters like a data stream resolving.
export default function ScrambleText({ words, interval = 2800 }) {
  const [text, setText] = useState(words[0]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    let index = 0;
    let raf = 0;
    let timer = 0;

    function decode(target) {
      const start = performance.now();
      const duration = 700;
      const step = (now) => {
        const progress = Math.min(1, (now - start) / duration);
        const revealed = Math.floor(progress * target.length);
        let out = target.slice(0, revealed);
        for (let i = revealed; i < target.length; i++) {
          out += target[i] === " " ? " " : GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
        }
        setText(out);
        if (progress < 1) raf = requestAnimationFrame(step);
      };
      raf = requestAnimationFrame(step);
    }

    timer = setInterval(() => {
      index = (index + 1) % words.length;
      decode(words[index]);
    }, interval);

    return () => {
      clearInterval(timer);
      cancelAnimationFrame(raf);
    };
  }, [words, interval]);

  return (
    <span className="scramble" aria-label={words.join(", ")}>
      <span aria-hidden="true">{text}</span>
    </span>
  );
}
