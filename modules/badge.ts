import { defineModule, TRANSFORM_PARAMS, z } from "rio";

/** The workspace's badge: a blue circle. Projects can shadow it with their own modules/badge.ts. */
export default defineModule({
  kind: "visual",
  title: "Badge",
  description: "A round badge with a short label.",
  params: z.object({
    ...TRANSFORM_PARAMS,
    label: z.string().default("New"),
    size: z.number().positive().default(220),
  }),
  draw: ({ ctx, params: p }) => {
    ctx.fillStyle = "#1f6feb";
    ctx.beginPath();
    ctx.arc(p.size / 2, p.size / 2, p.size / 2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = "#ffffff";
    ctx.font = `800 ${Math.round(p.size / 4.5)}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(p.label, p.size / 2, p.size / 2);
    return { width: p.size, height: p.size };
  },
});
