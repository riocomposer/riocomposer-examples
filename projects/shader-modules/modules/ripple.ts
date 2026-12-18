import { defineModule, z } from "rio";

/** An effect: one input, u0. */
export default defineModule({
  kind: "effect",
  title: "Ripple",
  description: "Waves run through the picture.",
  params: z.object({
    amount: z.number().min(0).max(1).default(0.5),
    frequency: z.number().default(28),
  }),
  shader: `void main() {
    vec2 q = uv;
    q.x += sin(uv.y * uFrequency + uTime * 6.0) * 0.012 * uAmount;
    q.y += cos(uv.x * uFrequency * 0.7 + uTime * 5.0) * 0.008 * uAmount;
    o = texture(u0, q);
  }`,
});
