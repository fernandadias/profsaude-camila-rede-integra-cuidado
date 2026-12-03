"use client";

import { useEffect, useRef } from "react";

/*
  Fundo das seções escuras: a grade de cubos isométricos do símbolo "iC", quase apagada sobre o
  azul-marinho. Cada face do cubo é uma peça com os cantos levemente arredondados, como as peças
  da logo. Pulsos ciano correm pelas arestas, como um sinal atravessando a rede, fazem a curva
  pelo mesmo canto arredondado e, ao fim do caminho, acendem um cubo com o sombreado da logo
  (topo claro, laterais indo ao azul-oceano). Roda sem fim (não há emenda de loop), só enquanto
  está na tela, e fica parado para quem pede menos movimento.
*/

type Pt = [number, number];
type Vertex = { x: number; y: number; adj: number[] };
type Cube = { cx: number; cy: number; faces: Pt[][]; fills: Pt[][] };
type Pulse = { path: number[]; seg: number; d: number; speed: number; maxSegs: number; age: number; dying: number; trail: number[] };
type Lit = { cube: number; age: number; dur: number };

const SQRT3 = Math.sqrt(3);
const ROUND = 0.14; // raio do canto em relação à aresta, perto do arredondado do símbolo
const GAP = 1.2; // respiro entre as faces do cubo aceso, como os cortes da logo
const TRAIL = 80;
const BAND = 10;
const LINE = "rgba(73, 228, 255, 0.075)";
const HEAD = "0, 200, 231";
const TOP = "73, 228, 255";
const LEFT = "0, 200, 231";
const RIGHT = "0, 85, 128";
const SHADES: [string, number][] = [
  [TOP, 1],
  [LEFT, 0.6],
  [RIGHT, 0.9],
];

export function IsoGrid({ className = "", cell = 34, density = 1 }: { className?: string; cell?: number; density?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let W = 0;
    let H = 0;
    let dpr = 1;
    let s = cell;
    let R = 0;
    let verts: Vertex[] = [];
    let cubes: Cube[] = [];
    let grid: HTMLCanvasElement | null = null;
    let pulses: Pulse[] = [];
    let lit: Lit[] = [];
    let raf = 0;
    let visible = false;
    let last = 0;
    let untilLit = 1;

    // mais forte no meio, some para as bordas
    const falloff = (x: number, y: number) => {
      const dx = (x - W * 0.5) / (W * 0.62);
      const dy = (y - H * 0.45) / (H * 0.75);
      return Math.max(0.2, 1 - Math.min(1, Math.sqrt(dx * dx + dy * dy)) * 0.8);
    };

    const inView = (x: number, y: number) => x > -s && x < W + s && y > -s && y < H + s;

    // quanto o canto arredondado come de cada aresta, pelo ângulo entre elas
    const trim = (ax: number, ay: number, vx: number, vy: number, bx: number, by: number) => {
      const ux = ax - vx;
      const uy = ay - vy;
      const wx = bx - vx;
      const wy = by - vy;
      const lu = Math.hypot(ux, uy);
      const lw = Math.hypot(wx, wy);
      if (!lu || !lw) return 0;
      const phi = Math.acos(Math.max(-1, Math.min(1, (ux * wx + uy * wy) / (lu * lw))));
      if (phi > 3.05 || phi < 0.7) return 0; // reta ou volta: sem curva
      return R / Math.tan(phi / 2);
    };

    const quad = (ax: number, ay: number, vx: number, vy: number, bx: number, by: number, t: number): Pt => {
      const m = 1 - t;
      return [m * m * ax + 2 * m * t * vx + t * t * bx, m * m * ay + 2 * m * t * vy + t * t * by];
    };

    // polígono com os cantos arredondados: cada canto é uma curva com o próprio vértice de controle
    const rounded = (c: CanvasRenderingContext2D, pts: Pt[]) => {
      const n = pts.length;
      for (let i = 0; i < n; i++) {
        const [px, py] = pts[(i + n - 1) % n];
        const [vx, vy] = pts[i];
        const [nx, ny] = pts[(i + 1) % n];
        const k = trim(px, py, vx, vy, nx, ny);
        const lp = Math.hypot(px - vx, py - vy);
        const ln = Math.hypot(nx - vx, ny - vy);
        const ax = vx + ((px - vx) / lp) * k;
        const ay = vy + ((py - vy) / lp) * k;
        if (i === 0) c.moveTo(ax, ay);
        else c.lineTo(ax, ay);
        c.quadraticCurveTo(vx, vy, vx + ((nx - vx) / ln) * k, vy + ((ny - vy) / ln) * k);
      }
      c.closePath();
    };

    // recua as arestas do polígono para dentro, para as faces acesas não encostarem umas nas outras
    const inset = (pts: Pt[], g: number): Pt[] =>
      pts.map(([vx, vy], i) => {
        const [px, py] = pts[(i + pts.length - 1) % pts.length];
        const [nx, ny] = pts[(i + 1) % pts.length];
        const lp = Math.hypot(px - vx, py - vy);
        const ln = Math.hypot(nx - vx, ny - vy);
        const ux = (px - vx) / lp;
        const uy = (py - vy) / lp;
        const wx = (nx - vx) / ln;
        const wy = (ny - vy) / ln;
        const bx = ux + wx;
        const by = uy + wy;
        const lb = Math.hypot(bx, by) || 1;
        const half = Math.acos(Math.max(-1, Math.min(1, ux * wx + uy * wy))) / 2;
        const push = g / Math.sin(half);
        return [vx + (bx / lb) * push, vy + (by / lb) * push];
      });

    const randomVertex = () => {
      for (let k = 0; k < 40; k++) {
        const i = Math.floor(Math.random() * verts.length);
        if (inView(verts[i].x, verts[i].y) && verts[i].adj.length > 1) return i;
      }
      return 0;
    };

    const choose = (prev: number, cur: number) => {
      const options = verts[cur].adj.filter((v) => v !== prev && inView(verts[v].x, verts[v].y));
      return options.length ? options[Math.floor(Math.random() * options.length)] : prev;
    };

    const segLen = (p: Pulse) => {
      const a = verts[p.path[p.seg]];
      const b = verts[p.path[p.seg + 1]];
      return Math.hypot(b.x - a.x, b.y - a.y) || 1;
    };

    // o caminho já sabe o próximo vértice, para o pulso começar a curva antes de chegar
    const spawn = (warm: boolean): Pulse => {
      const a = randomVertex();
      const b = verts[a].adj[Math.floor(Math.random() * verts[a].adj.length)];
      const p: Pulse = {
        path: [a, b, choose(a, b)],
        seg: 0,
        d: 0,
        speed: 70 + Math.random() * 80,
        maxSegs: 5 + Math.floor(Math.random() * 9),
        age: warm ? 1 : 0,
        dying: -1,
        trail: [],
      };
      if (warm) p.d = Math.random() * segLen(p);
      return p;
    };

    const nearestCube = (x: number, y: number) => {
      let best = 0;
      let bd = Infinity;
      for (let i = 0; i < cubes.length; i++) {
        const d = (cubes[i].cx - x) ** 2 + (cubes[i].cy - y) ** 2;
        if (d < bd) {
          bd = d;
          best = i;
        }
      }
      return best;
    };

    // canto do caminho no vértice path[at], pelo ângulo entre a aresta que chega e a que sai
    const cornerK = (p: Pulse, at: number) => {
      const a = p.path[at - 1];
      const b = p.path[at + 1];
      if (a === undefined || b === undefined) return 0;
      const v = verts[p.path[at]];
      return trim(verts[a].x, verts[a].y, v.x, v.y, verts[b].x, verts[b].y);
    };

    const head = (p: Pulse): Pt => {
      const A = verts[p.path[p.seg]];
      const B = verts[p.path[p.seg + 1]];
      const len = Math.hypot(B.x - A.x, B.y - A.y) || 1;
      const ux = (B.x - A.x) / len;
      const uy = (B.y - A.y) / len;
      const kA = cornerK(p, p.seg);
      const kB = cornerK(p, p.seg + 1);
      if (kA > 0 && p.d < kA) {
        const P = verts[p.path[p.seg - 1]];
        const lp = Math.hypot(P.x - A.x, P.y - A.y);
        return quad(A.x + ((P.x - A.x) / lp) * kA, A.y + ((P.y - A.y) / lp) * kA, A.x, A.y, A.x + ux * kA, A.y + uy * kA, 0.5 + p.d / (2 * kA));
      }
      if (kB > 0 && p.d > len - kB) {
        const N = verts[p.path[p.seg + 2]];
        const ln = Math.hypot(N.x - B.x, N.y - B.y);
        return quad(B.x - ux * kB, B.y - uy * kB, B.x, B.y, B.x + ((N.x - B.x) / ln) * kB, B.y + ((N.y - B.y) / ln) * kB, (p.d - (len - kB)) / (2 * kB));
      }
      return [A.x + ux * p.d, A.y + uy * p.d];
    };

    const step = (dt: number) => {
      for (let i = 0; i < pulses.length; i++) {
        const p = pulses[i];
        p.age += dt;
        if (p.dying >= 0) {
          p.dying += dt;
          if (p.dying > 0.6) pulses[i] = spawn(false);
          continue;
        }
        p.d += p.speed * dt;
        for (;;) {
          const len = segLen(p);
          if (p.d < len) break;
          if (p.seg + 1 >= p.maxSegs) {
            // chegou: acende o cubo mais próximo e começa a apagar
            p.d = len;
            p.dying = 0;
            const end = verts[p.path[p.seg + 1]];
            if (lit.length < 6) lit.push({ cube: nearestCube(end.x, end.y), age: 0, dur: 3.4 });
            break;
          }
          p.d -= len;
          p.seg += 1;
          if (p.path.length < p.maxSegs + 1) p.path.push(choose(p.path[p.path.length - 2], p.path[p.path.length - 1]));
        }
        // rastro: guarda as posições da cabeça e corta o que passou de 80 px
        const [hx, hy] = head(p);
        const tr = p.trail;
        tr.push(hx, hy);
        let acc = 0;
        for (let k = tr.length / 2 - 1; k > 0; k--) {
          acc += Math.hypot(tr[2 * k] - tr[2 * k - 2], tr[2 * k + 1] - tr[2 * k - 1]);
          if (acc > TRAIL) {
            tr.splice(0, 2 * (k - 1));
            break;
          }
        }
      }
      untilLit -= dt;
      if (untilLit <= 0) {
        untilLit = 1.4 + Math.random() * 1.6;
        if (lit.length < 6) lit.push({ cube: nearestCube(Math.random() * W, Math.random() * H), age: 0, dur: 3.4 });
      }
      for (const l of lit) l.age += dt;
      lit = lit.filter((l) => l.age < l.dur);
    };

    const build = () => {
      const r = canvas.getBoundingClientRect();
      W = r.width;
      H = r.height;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round(W * dpr));
      canvas.height = Math.max(1, Math.round(H * dpr));
      s = W < 810 ? cell * 0.8 : cell;
      R = s * ROUND;
      const hw = (SQRT3 / 2) * s;

      verts = [];
      cubes = [];
      const map = new Map<string, number>();
      const edges = new Set<string>();
      const vid = (x: number, y: number) => {
        const k = `${Math.round(x * 2)},${Math.round(y * 2)}`;
        let i = map.get(k);
        if (i === undefined) {
          i = verts.length;
          verts.push({ x, y, adj: [] });
          map.set(k, i);
        }
        return i;
      };
      const link = (a: number, b: number) => {
        const k = a < b ? `${a}-${b}` : `${b}-${a}`;
        if (edges.has(k)) return;
        edges.add(k);
        verts[a].adj.push(b);
        verts[b].adj.push(a);
      };

      // hexágonos de ponta para cima (como o símbolo), cada um com o "Y" que vira cubo
      const rows = Math.ceil(H / (1.5 * s)) + 2;
      const cols = Math.ceil(W / (2 * hw)) + 2;
      const angles = [-90, -30, 30, 90, 150, 210].map((d) => (d * Math.PI) / 180);
      for (let j = -1; j < rows; j++) {
        for (let i = -1; i < cols; i++) {
          const cx = i * 2 * hw + (j & 1 ? hw : 0);
          const cy = j * 1.5 * s;
          const pts = angles.map((a) => [cx + s * Math.cos(a), cy + s * Math.sin(a)] as Pt);
          const ids = pts.map((p) => vid(p[0], p[1]));
          const c = vid(cx, cy);
          for (let k = 0; k < 6; k++) link(ids[k], ids[(k + 1) % 6]);
          link(c, ids[1]);
          link(c, ids[3]);
          link(c, ids[5]);
          const [top, ur, lr, bottom, ll, ul] = pts;
          const center: Pt = [cx, cy];
          const faces = [
            [top, ur, center, ul],
            [ul, center, bottom, ll],
            [ur, lr, bottom, center],
          ];
          cubes.push({ cx, cy, faces, fills: faces.map((f) => inset(f, GAP)) });
        }
      }

      grid = document.createElement("canvas");
      grid.width = canvas.width;
      grid.height = canvas.height;
      const g = grid.getContext("2d");
      if (g) {
        g.scale(dpr, dpr);
        g.strokeStyle = LINE;
        g.lineWidth = 1;
        // um traço só para a grade inteira: as arestas que duas faces dividem não somam
        g.beginPath();
        for (const c of cubes) for (const f of c.faces) rounded(g, f);
        g.stroke();
        g.globalCompositeOperation = "destination-in";
        const rg = g.createRadialGradient(W * 0.5, H * 0.45, 0, W * 0.5, H * 0.45, Math.max(W, H) * 0.7);
        rg.addColorStop(0, "rgba(0,0,0,1)");
        rg.addColorStop(1, "rgba(0,0,0,0.2)");
        g.fillStyle = rg;
        g.fillRect(0, 0, W, H);
      }

      const n = Math.max(4, Math.round(((W * H) / 80000) * density));
      pulses = Array.from({ length: n }, () => spawn(true));
      lit = [];
      // um segundo de ensaio para os rastros já começarem desenhados
      for (let k = 0; k < 60; k++) step(1 / 60);
      if (still) lit = [0, 1, 2].map(() => ({ cube: nearestCube(Math.random() * W, Math.random() * H), age: 1.6, dur: 3.2 }));
    };

    const drawCube = (c: Cube, a: number) => {
      c.fills.forEach((f, i) => {
        ctx.beginPath();
        rounded(ctx, f);
        ctx.fillStyle = `rgba(${SHADES[i][0]}, ${a * SHADES[i][1]})`;
        ctx.fill();
      });
    };

    const drawPulse = (p: Pulse) => {
      const tr = p.trail;
      const m = tr.length / 2;
      if (!m) return;
      const hx = tr[tr.length - 2];
      const hy = tr[tr.length - 1];
      const life = Math.min(1, p.age / 0.5) * (p.dying >= 0 ? Math.max(0, 1 - p.dying / 0.6) : 1);
      const f = falloff(hx, hy) * life;
      if (f <= 0.01) return;
      const alpha = (along: number) => 0.85 * f * Math.max(0, 1 - along / TRAIL);
      // rastro em faixas de 10 px, cada uma com o seu degradê, da cabeça para trás
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 1.5;
      let along = 0;
      let k = m - 1;
      while (k > 0) {
        const start = along;
        const x0 = tr[2 * k];
        const y0 = tr[2 * k + 1];
        ctx.beginPath();
        ctx.moveTo(x0, y0);
        while (k > 0 && along - start < BAND) {
          along += Math.hypot(tr[2 * k] - tr[2 * k - 2], tr[2 * k + 1] - tr[2 * k - 1]);
          k--;
          ctx.lineTo(tr[2 * k], tr[2 * k + 1]);
        }
        const x1 = tr[2 * k];
        const y1 = tr[2 * k + 1];
        if (Math.hypot(x1 - x0, y1 - y0) > 0.5) {
          const grad = ctx.createLinearGradient(x0, y0, x1, y1);
          grad.addColorStop(0, `rgba(${HEAD}, ${alpha(start)})`);
          grad.addColorStop(1, `rgba(${HEAD}, ${alpha(along)})`);
          ctx.strokeStyle = grad;
        } else {
          ctx.strokeStyle = `rgba(${HEAD}, ${alpha(start)})`;
        }
        ctx.stroke();
      }
      ctx.fillStyle = `rgba(${HEAD}, ${0.12 * f})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = `rgba(${TOP}, ${0.95 * f})`;
      ctx.beginPath();
      ctx.arc(hx, hy, 1.8, 0, Math.PI * 2);
      ctx.fill();
    };

    const draw = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      if (grid) ctx.drawImage(grid, 0, 0, W, H);
      for (const l of lit) {
        const c = cubes[l.cube];
        if (!c) continue;
        const a = Math.sin(Math.PI * Math.min(1, l.age / l.dur)) * 0.26 * falloff(c.cx, c.cy);
        drawCube(c, a);
      }
      for (const p of pulses) drawPulse(p);
    };

    const frame = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000 || 0);
      last = now;
      step(dt);
      draw();
      if (visible) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      build();
      draw();
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting && !still;
      cancelAnimationFrame(raf);
      if (visible) {
        last = performance.now();
        raf = requestAnimationFrame(frame);
      }
    });
    io.observe(canvas);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
    };
  }, [cell, density]);

  return <canvas ref={ref} aria-hidden className={`block size-full ${className}`} />;
}
