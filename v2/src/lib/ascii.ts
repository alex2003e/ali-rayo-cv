// Convierte un flujo (nodos en columnas y filas, aristas) en un diagrama ASCII.
// Devuelve las líneas de texto y, por cada arista, las celdas que recorre (para animar paquetes).
import type { Flow } from "../data/site";

export type AsciiDiagram = { lines: string[]; cols: number; paths: [number, number][][] };

const NW = 21; // ancho de caja en caracteres
const NH = 4; // alto de caja: borde, 2 líneas, borde
const GX = 6; // espacio entre columnas
const GY = 1; // espacio entre filas

export function renderFlow(flow: Flow): AsciiDiagram {
  const cols = Math.max(...flow.nodes.map((n) => n.col)) + 1;
  const rows = Math.max(...flow.nodes.map((n) => n.row)) + 1;
  const W = cols * NW + (cols - 1) * GX;
  const H = rows * NH + (rows - 1) * GY;
  const g: string[][] = Array.from({ length: H }, () => Array(W).fill(" "));
  const put = (x: number, y: number, c: string) => { if (y >= 0 && y < H && x >= 0 && x < W) g[y][x] = c; };
  const at = (n: { col: number; row: number }) => ({ x: n.col * (NW + GX), y: n.row * (NH + GY) });
  const byId = Object.fromEntries(flow.nodes.map((n) => [n.id, n]));

  const paths: [number, number][][] = [];
  for (const [a, b] of flow.edges) {
    const A = at(byId[a]), B = at(byId[b]);
    const x1 = A.x + NW, y1 = A.y + 2, x2 = B.x - 1, y2 = B.y + 2;
    const xm = x1 + 2;
    const path: [number, number][] = [];
    for (let x = x1; x <= xm; x++) { path.push([x, y1]); put(x, y1, "-"); }
    const dy = Math.sign(y2 - y1);
    if (dy !== 0) {
      put(xm, y1, "+");
      for (let y = y1 + dy; y !== y2; y += dy) { path.push([xm, y]); put(xm, y, "|"); }
      path.push([xm, y2]); put(xm, y2, "+");
    }
    for (let x = xm + 1; x < x2; x++) { path.push([x, y2]); put(x, y2, "-"); }
    path.push([x2, y2]); put(x2, y2, ">");
    paths.push(path);
  }

  for (const n of flow.nodes) {
    const { x, y } = at(n);
    const h = n.accent ? "=" : "-";
    const c = n.accent ? "*" : "+";
    put(x, y, c); put(x + NW - 1, y, c); put(x, y + NH - 1, c); put(x + NW - 1, y + NH - 1, c);
    for (let i = 1; i < NW - 1; i++) { put(x + i, y, h); put(x + i, y + NH - 1, h); }
    for (let j = 1; j < NH - 1; j++) { put(x, y + j, "|"); put(x + NW - 1, y + j, "|"); }
    const lines = n.label.split("\n").slice(0, 2);
    const top = lines.length === 1 ? 1 : 1;
    lines.forEach((ln, j) => {
      const t = ln.slice(0, NW - 4);
      const sx = x + 2;
      for (let k = 0; k < t.length; k++) put(sx + k, y + top + j + (lines.length === 1 ? 0 : 0), t[k]);
    });
  }
  return { lines: g.map((r) => r.join("").replace(/\s+$/, "")), cols: W, paths };
}
