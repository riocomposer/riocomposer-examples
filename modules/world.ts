import { defineModule, TRANSFORM_PARAMS, z } from "rio";
import map from "./world.countries.json";

type Country = { name: string; paths: string[]; box: [number, number, number, number] };
type Camera = { scale: number; x: number; y: number };

const countries = map.countries as Record<string, Country>;
const shapes = new Map<string, Path2D[]>();
const shapesOf = (code: string) => {
  let found = shapes.get(code);
  if (!found) {
    found = countries[code]?.paths.map((d) => new Path2D(d)) ?? [];
    shapes.set(code, found);
  }
  return found;
};

/** A country by ISO code ("BR") or by name ("Brazil"); "world" or nothing is the whole map. */
const codeOf = (key: unknown) => {
  if (typeof key !== "string" || key === "" || key.toLowerCase() === "world") return undefined;
  return countries[key] ? key : Object.keys(countries).find((c) => countries[c]?.name.toLowerCase() === key.toLowerCase());
};

const mix = (a: string, b: string, t: number) => {
  const rgb = (h: string) => {
    const s = h.replace("#", "");
    const full = s.length === 3 ? [...s].map((c) => c + c).join("") : s.slice(0, 6);
    return [0, 2, 4].map((i) => Number.parseInt(full.slice(i, i + 2), 16));
  };
  const [x, y] = [rgb(a), rgb(b)];
  return `rgb(${x.map((v, i) => Math.round(v + ((y[i] ?? v) - v) * t)).join(",")})`;
};

export default defineModule({
  kind: "visual",
  title: "World map",
  description:
    'Every country of the world. focus moves the camera to a country (ISO code "BR" or name "Brazil"; "world" for the whole map) and colours it; make it follow cues to fly from country to country on each beat.',
  params: z.object({
    ...TRANSFORM_PARAMS,
    focus: z.string().optional().describe('The country in focus, e.g. "BR", or "world". Usually { "follow": "cues" }.'),
    zoom: z.number().min(0).max(1).default(1).describe("How far the camera goes into the focus: 0 stays on the whole world, 1 fills the frame with it."),
    padding: z.number().min(0.1).max(1).default(0.75).describe("How much of the frame the focused country fills."),
    highlight: z.string().default("#ff5470").describe("Colour of the country in focus."),
    highlights: z
      .record(z.string(), z.string())
      .default({})
      .describe('More countries to colour, e.g. { "US": "#68abdf" }.'),
    fill: z.string().default("#2a2a2a").describe("Colour of the other countries."),
    stroke: z.string().default("#1a1a1a").describe("Colour of the borders."),
  }),
  draw: ({ ctx, width, height, params: p, cues }) => {
    const fit = Math.min(width / map.width, height / map.height);
    const whole: Camera = { scale: fit, x: map.width / 2, y: map.height / 2 };
    const cameraOn = (code: string | undefined): Camera => {
      const box = code ? countries[code]?.box : undefined;
      if (!box) return whole;
      const [x0, y0, x1, y1] = box;
      const target = Math.min(width / Math.max(1, x1 - x0), height / Math.max(1, y1 - y0)) * p.padding;
      const scale = fit * (Math.max(target, fit) / fit) ** p.zoom;
      return { scale, x: whole.x + ((x0 + x1) / 2 - whole.x) * p.zoom, y: whole.y + ((y0 + y1) / 2 - whole.y) * p.zoom };
    };

    const move = cues.focus ?? { from: p.focus, to: p.focus, progress: 1 };
    const from = codeOf(move.from);
    const to = codeOf(move.to);
    const t = move.progress;
    const a = cameraOn(from);
    const b = cameraOn(to);
    // Fly: halfway, the camera shows both countries; the scale follows a smooth curve through that.
    const union = (x: string | undefined, y: string | undefined) => {
      const bx = x ? countries[x]?.box : undefined;
      const by = y ? countries[y]?.box : undefined;
      if (!bx || !by) return undefined;
      return [Math.min(bx[0], by[0]), Math.min(bx[1], by[1]), Math.max(bx[2], by[2]), Math.max(bx[3], by[3])];
    };
    const both = from !== to ? union(from, to) : undefined;
    const [la, lb] = [Math.log(a.scale), Math.log(b.scale)];
    let lm = (la + lb) / 2;
    if (both) {
      const span = Math.min(width / Math.max(1, both[2] - both[0]), height / Math.max(1, both[3] - both[1])) * p.padding;
      lm = Math.min(lm, Math.log(Math.max(fit, span)));
    }
    const scale = Math.exp(la * (1 - t) * (1 - 2 * t) + 4 * lm * t * (1 - t) + lb * t * (2 * t - 1));
    const cx = a.x + (b.x - a.x) * t;
    const cy = a.y + (b.y - a.y) * t;

    const colours = new Map<string, string>();
    for (const [key, colour] of Object.entries(p.highlights)) {
      const code = codeOf(key);
      if (code) colours.set(code, colour);
    }
    if (from && from !== to) colours.set(from, mix(p.highlight, colours.get(from) ?? p.fill, t));
    if (to) colours.set(to, from === to ? p.highlight : mix(colours.get(to) ?? p.fill, p.highlight, t));

    ctx.save();
    ctx.translate(width / 2, height / 2);
    ctx.scale(scale, scale);
    ctx.translate(-cx, -cy);
    ctx.lineWidth = 1 / scale;
    ctx.lineJoin = "round";
    ctx.strokeStyle = p.stroke;
    for (const code of Object.keys(countries)) {
      ctx.fillStyle = colours.get(code) ?? p.fill;
      for (const shape of shapesOf(code)) {
        ctx.fill(shape);
        ctx.stroke(shape);
      }
    }
    ctx.restore();
    return { width, height };
  },
});
