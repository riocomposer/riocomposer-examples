import { defineModule, z } from "rio";

/** A generator: a shader with no input that fills the frame. */
export default defineModule({
  kind: "generator",
  title: "Plasma",
  description: "Moving bands of colour.",
  dynamic: true,
  params: z.object({
    speed: z.number().default(0.6),
    density: z.number().default(6),
    tint: z.string().default("#7a5cff"),
  }),
  shader: `void main() {
    float t = uTime * uSpeed;
    vec2 p = uv * uDensity;
    float v = sin(p.x + t) + sin(p.y * 1.3 - t) + sin((p.x + p.y) * 0.7 + t * 1.7);
    vec3 band = 0.5 + 0.5 * cos(vec3(0.0, 2.1, 4.2) + v * 1.4);
    o = vec4(mix(band, uTint.rgb, 0.35), 1.0);
  }`,
});
