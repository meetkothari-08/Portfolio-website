import React, { useMemo } from "react";

// Small generative data visual for each project, so every card has its own signature.
function seeded(seed) {
  let s = 0;
  for (let i = 0; i < seed.length; i++) s = (s * 31 + seed.charCodeAt(i)) >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

const W = 320;
const H = 160;

function Graph({ rand }) {
  const nodes = Array.from({ length: 22 }, () => ({ x: 20 + rand() * (W - 40), y: 16 + rand() * (H - 32) }));
  const edges = [];
  nodes.forEach((n, i) => {
    const sorted = nodes
      .map((m, j) => ({ j, d: (m.x - n.x) ** 2 + (m.y - n.y) ** 2 }))
      .sort((a, b) => a.d - b.d)
      .slice(1, 3);
    sorted.forEach(({ j }) => edges.push([i, j]));
  });
  const flagged = new Set([3, 7, 12]);
  return (
    <g>
      {edges.map(([a, b], i) => (
        <line key={i} x1={nodes[a].x} y1={nodes[a].y} x2={nodes[b].x} y2={nodes[b].y} className="g-line" />
      ))}
      {nodes.map((n, i) => (
        <circle key={i} cx={n.x} cy={n.y} r={flagged.has(i) ? 5 : 3} className={flagged.has(i) ? "g-hot g-pulse" : "g-dot"} />
      ))}
    </g>
  );
}

function Cluster() {
  const centers = [
    [80, 80],
    [160, 52],
    [240, 96],
  ];
  return (
    <g>
      <polygon points={centers.map((c) => c.join(",")).join(" ")} className="g-line" fill="none" />
      {centers.map(([x, y], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={26} className="g-ring" />
          <circle cx={x} cy={y} r={10} className={i === 2 ? "g-hot" : "g-fill"} />
          {[0, 1, 2, 3, 4, 5].map((k) => (
            <circle
              key={k}
              cx={x + Math.cos((k / 6) * Math.PI * 2) * 40}
              cy={y + Math.sin((k / 6) * Math.PI * 2) * 40}
              r={2}
              className="g-dot"
            />
          ))}
        </g>
      ))}
      <rect x={128} y={124} width={64} height={18} rx={9} className="g-ring" />
      <line x1={160} y1={124} x2={160} y2={70} className="g-line g-dash" />
    </g>
  );
}

function Rank({ rand }) {
  const values = Array.from({ length: 7 }, (_, i) => 0.95 - i * 0.11 - rand() * 0.05);
  return (
    <g>
      {values.map((v, i) => (
        <g key={i}>
          <rect x={60} y={18 + i * 19} width={(W - 90) * v} height={10} rx={5} className={i === 0 ? "g-hot" : "g-fill"} />
          <circle cx={40} cy={23 + i * 19} r={3} className="g-dot" />
        </g>
      ))}
    </g>
  );
}

function Galaxy({ rand }) {
  const clusters = Array.from({ length: 6 }, () => ({ x: 40 + rand() * (W - 80), y: 30 + rand() * (H - 60) }));
  const pts = [];
  clusters.forEach((c, ci) => {
    for (let i = 0; i < 26; i++) {
      const a = rand() * Math.PI * 2;
      const r = Math.sqrt(rand()) * 26;
      pts.push({ x: c.x + Math.cos(a) * r * 1.4, y: c.y + Math.sin(a) * r, c: ci });
    }
  });
  return (
    <g>
      {pts.map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.c === 2 ? 2.2 : 1.6} className={p.c === 2 ? "g-hot" : p.c % 2 ? "g-cyan" : "g-dot"} />
      ))}
      <text x={clusters[2].x + 6} y={clusters[2].y - 4} className="g-star">★</text>
    </g>
  );
}

function Line({ rand }) {
  const series = (drift, vol) => {
    let v = H - 30;
    return Array.from({ length: 40 }, (_, i) => {
      v -= drift + (rand() - 0.5) * vol;
      return `${10 + i * 7.7},${Math.max(10, Math.min(H - 10, v))}`;
    }).join(" ");
  };
  return (
    <g>
      <polyline points={series(1.2, 18)} className="g-path-muted" />
      <polyline points={series(2.4, 10)} className="g-path" />
      <line x1={10} y1={H - 20} x2={W - 10} y2={H - 20} className="g-line" />
    </g>
  );
}

function Pareto() {
  const bars = [0.95, 0.62, 0.44, 0.33, 0.26, 0.2, 0.16, 0.13, 0.1, 0.08];
  let acc = 0;
  const total = bars.reduce((a, b) => a + b, 0);
  const curve = bars
    .map((b, i) => {
      acc += b;
      return `${34 + i * 27},${H - 18 - (acc / total) * (H - 36)}`;
    })
    .join(" ");
  return (
    <g>
      {bars.map((b, i) => (
        <rect key={i} x={24 + i * 27} y={H - 18 - b * (H - 50)} width={18} height={b * (H - 50)} rx={3} className={i === 0 ? "g-hot" : "g-fill"} />
      ))}
      <polyline points={curve} className="g-path" />
    </g>
  );
}

function Flow() {
  const steps = ["Order", "Approve", "Dispatch", "Invoice"];
  return (
    <g>
      {steps.map((s, i) => (
        <g key={s}>
          <rect x={14 + i * 76} y={58} width={64} height={44} rx={10} className={i === 3 ? "g-hot-ring" : "g-ring"} />
          <text x={46 + i * 76} y={84} className="g-label">{s}</text>
          {i < 3 && <line x1={78 + i * 76} y1={80} x2={90 + i * 76} y2={80} className="g-line" />}
        </g>
      ))}
      <path d="M 46 58 C 46 20, 274 20, 274 58" className="g-path-muted g-dash" />
    </g>
  );
}

function Tiers() {
  const labels = ["Poor", "Fair", "Good", "Excellent"];
  return (
    <g>
      {labels.map((l, i) => (
        <g key={l}>
          <rect x={30 + i * 68} y={H - 26 - (i + 1) * 26} width={52} height={(i + 1) * 26} rx={6} className={i === 3 ? "g-hot" : "g-fill"} />
          <text x={56 + i * 68} y={H - 10} className="g-label">{l}</text>
        </g>
      ))}
    </g>
  );
}

function Bars({ rand }) {
  return (
    <g>
      {Array.from({ length: 16 }, (_, i) => {
        const h = 24 + rand() * 70 + i * 2.5;
        return <rect key={i} x={18 + i * 18} y={H - 20 - h} width={11} height={h} rx={2} className={i > 12 ? "g-cyan-fill" : "g-fill"} />;
      })}
      <line x1={232} y1={30} x2={310} y2={18} className="g-path g-dash" />
    </g>
  );
}

function Diff({ rand }) {
  // Two filings side by side: last year on the left, this year on the right.
  const rows = Array.from({ length: 9 }, (_, i) => ({ w: 0.45 + rand() * 0.5, kind: [2, 6].includes(i) ? "mod" : i === 4 ? "add" : i === 8 ? "del" : "same" }));
  const colW = 128;
  return (
    <g>
      {[22, 170].map((x, side) => (
        <g key={x}>
          <rect x={x} y={8} width={colW} height={H - 16} rx={8} className="g-ring" />
          {rows.map((r, i) => {
            const y = 20 + i * 14;
            const hidden = (side === 0 && r.kind === "add") || (side === 1 && r.kind === "del");
            const cls = r.kind === "same" ? "g-fill" : r.kind === "add" ? "g-hot" : r.kind === "del" ? "g-del" : side === 1 ? "g-cyan-fill" : "g-fill";
            return hidden ? (
              <line key={i} x1={x + 10} y1={y + 3} x2={x + colW - 10} y2={y + 3} className="g-line g-dash" />
            ) : (
              <rect key={i} x={x + 10} y={y} width={(colW - 20) * r.w} height={6} rx={3} className={cls} />
            );
          })}
        </g>
      ))}
      {rows.map((r, i) =>
        r.kind === "mod" ? <line key={i} x1={150} y1={23 + i * 14} x2={170} y2={23 + i * 14} className="g-path" /> : null
      )}
    </g>
  );
}

function Heal() {
  // A pipeline of stages: one breaks (red) and a green patched path routes around it.
  const xs = [36, 98, 160, 222, 284];
  const y = 96;
  return (
    <g>
      {xs.slice(0, -1).map((x, i) =>
        i === 1 || i === 2 ? (
          <line key={i} x1={x + 14} y1={y} x2={xs[i + 1] - 14} y2={y} className="g-line g-dash" />
        ) : (
          <line key={i} x1={x + 14} y1={y} x2={xs[i + 1] - 14} y2={y} className="g-path-muted" />
        )
      )}
      <path d={`M ${xs[1]} ${y - 14} C ${xs[1]} 34, ${xs[3]} 34, ${xs[3]} ${y - 14}`} className="g-path" />
      {xs.map((x, i) => (
        <circle key={x} cx={x} cy={y} r={14} className={i === 2 ? "g-del-ring" : i === 1 || i === 3 ? "g-hot-ring" : "g-ring"} />
      ))}
      <path d={`M ${xs[2] - 6} ${y - 6} L ${xs[2] + 6} ${y + 6} M ${xs[2] + 6} ${y - 6} L ${xs[2] - 6} ${y + 6}`} className="g-del-stroke" />
      <circle cx={160} cy={40} r={4} className="g-hot g-pulse" />
      <text x={160} y={140} className="g-label">sandbox-tested patch</text>
    </g>
  );
}

const MAP = { graph: Graph, cluster: Cluster, rank: Rank, galaxy: Galaxy, line: Line, pareto: Pareto, flow: Flow, tiers: Tiers, bars: Bars, diff: Diff, heal: Heal };

export default function ProjectGlyph({ type, seed }) {
  const content = useMemo(() => {
    const Comp = MAP[type] || Bars;
    return <Comp rand={seeded(seed)} />;
  }, [type, seed]);
  return (
    <svg className="glyph" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {content}
    </svg>
  );
}
