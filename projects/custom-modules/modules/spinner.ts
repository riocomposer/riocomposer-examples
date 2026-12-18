import { defineModule, TRANSFORM_PARAMS, z } from "rio";

/**
 * A loading spinner. It moves with time on its own (its params stay the
 * same), so it says dynamic: true and is redrawn every frame.
 */
export default defineModule({
  kind: "visual",
  title: "Spinner",
  description: "Dots chasing each other around a circle.",
  dynamic: true,
  params: z.object({
    ...TRANSFORM_PARAMS,
    size: z.number().positive().default(160),
    dots: z.number().int().min(3).max(24).default(10),
    speed: z.number().default(1).describe("Turns a second."),
    color: z.string().default("#3fb950"),
  }),
  draw: ({ ctx, params: p, time }) => {
    const r = p.size / 2;
    for (let i = 0; i < p.dots; i++) {
      const a = (i / p.dots) * Math.PI * 2 + time * p.speed * Math.PI * 2;
      ctx.globalAlpha = (i + 1) / p.dots;
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(r + Math.cos(a) * r * 0.78, r + Math.sin(a) * r * 0.78, r * 0.13, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    return { width: p.size, height: p.size };
  },
});
