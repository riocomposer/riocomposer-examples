import { defineModule, TRANSFORM_PARAMS, z } from "rio";

/** A bar chart whose bars grow with `progress`: bind it to the clip to build it on screen. */
export default defineModule({
  kind: "visual",
  title: "Bar chart",
  description: "Labelled bars that grow from 0 to their values as progress goes from 0 to 1.",
  params: z.object({
    ...TRANSFORM_PARAMS,
    values: z.array(z.number()).default([3, 5, 2, 8]),
    labels: z.array(z.string()).default([]),
    max: z.number().positive().optional().describe("The value of a full bar; default the largest value."),
    progress: z.number().default(1).describe('How far the bars have grown, 0 to 1 (clamped). Usually { "bind": "clip.progress" }.'),
    width: z.number().positive().default(1200),
    height: z.number().positive().default(600),
    color: z.string().default("#58a6ff"),
  }),
  draw: ({ ctx, params: p }) => {
    const max = p.max ?? Math.max(1, ...p.values);
    // A binding's map keeps going past its range, so take any number and clamp it.
    const progress = Math.min(1, Math.max(0, p.progress));
    const slot = p.width / Math.max(1, p.values.length);
    const bar = slot * 0.62;
    const labelSpace = 64;
    const room = p.height - labelSpace;
    p.values.forEach((value, i) => {
      // Each bar starts a little after the one before it.
      const start = (i / p.values.length) * 0.4;
      const t = Math.min(1, Math.max(0, (progress - start) / 0.6));
      const eased = 1 - (1 - t) ** 3;
      const h = (value / max) * room * eased;
      const x = i * slot + (slot - bar) / 2;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.roundRect(x, room - h, bar, h, 10);
      ctx.fill();
      ctx.fillStyle = "#c9d1d9";
      ctx.font = "600 36px system-ui, -apple-system, sans-serif";
      ctx.textAlign = "center";
      ctx.textBaseline = "alphabetic";
      ctx.fillText(p.labels[i] ?? String(value), x + bar / 2, p.height - 12);
    });
    return { width: p.width, height: p.height };
  },
});
