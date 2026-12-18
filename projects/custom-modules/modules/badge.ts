import { defineModule, TRANSFORM_PARAMS, z } from "rio";

/** This project's badge shadows the workspace's modules/badge.ts: same id, its own look. */
export default defineModule({
  kind: "visual",
  title: "Badge (custom-modules' own)",
  description: "An orange star-burst badge with a short label.",
  params: z.object({
    ...TRANSFORM_PARAMS,
    label: z.string().default("New"),
    size: z.number().positive().default(220),
  }),
  draw: ({ ctx, params: p }) => {
    const r = p.size / 2;
    ctx.fillStyle = "#ffb020";
    ctx.beginPath();
    for (let i = 0; i < 24; i++) {
      const a = (i / 24) * Math.PI * 2;
      const k = i % 2 === 0 ? r : r * 0.82;
      const x = r + Math.cos(a) * k;
      const y = r + Math.sin(a) * k;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = "#0b0b0f";
    ctx.font = `800 ${Math.round(p.size / 4.5)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(p.label, r, r);
    return { width: p.size, height: p.size };
  },
});
