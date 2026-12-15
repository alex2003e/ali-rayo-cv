// Atlas de caracteres: cada combinación de carácter y color se dibuja una sola vez en un canvas pequeño.
// En cada cuadro solo se copian imágenes (drawImage), que es mucho más barato que fillText con cambios de fuente.
export type Sprite = { img: HTMLCanvasElement; w: number; h: number };

export function makeAtlas(chars: string[], colors: string[], base = 32, font = "ui-monospace, monospace") {
  const dpr = Math.min(devicePixelRatio || 1, 2);
  const map = new Map<string, Sprite>();
  const w = Math.ceil(base * 0.75), h = Math.ceil(base * 1.1);
  for (const ch of chars) for (const col of colors) {
    const key = ch + "|" + col;
    if (map.has(key)) continue;
    const c = document.createElement("canvas");
    c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr);
    const g = c.getContext("2d")!;
    g.scale(dpr, dpr);
    g.font = `${base}px ${font}`;
    g.textAlign = "center"; g.textBaseline = "middle";
    g.fillStyle = col;
    g.fillText(ch, w / 2, h / 2);
    map.set(key, { img: c, w, h });
  }
  return {
    base,
    get: (ch: string, col: string) => map.get(ch + "|" + col)!,
  };
}
