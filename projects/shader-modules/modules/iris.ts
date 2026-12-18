import { defineModule, z } from "rio";

/** A transition: two inputs, u0 (the clip before) and u1 (this one), and uProgress. */
export default defineModule({
  kind: "transition",
  title: "Iris",
  description: "This clip opens in a circle from the centre.",
  params: z.object({
    edge: z.string().default("#ffffff"),
  }),
  shader: `void main() {
    vec2 d = (uv - 0.5) * vec2(uResolution.x / uResolution.y, 1.0);
    float r = length(d);
    float open = uProgress * 1.05;
    float m = smoothstep(open, open - 0.01, r);
    float ring = smoothstep(0.012, 0.0, abs(r - open)) * (1.0 - uProgress);
    o = mix(texture(u0, uv), texture(u1, uv), m) + uEdge * ring;
  }`,
});
