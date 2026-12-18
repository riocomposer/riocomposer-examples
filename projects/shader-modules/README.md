# Shader modules

A module can be a GLSL fragment body instead of a `draw` function: `shader: "void main() { o = ...; }"`. Rio gives it `uv`, `uTime`, `uProgress`, `uResolution`, its inputs `u0` (and `u1`), and every number param as a `u<Name>` float (a colour param as a `vec4`). Write the result to `o`.

- `modules/plasma.ts`: a **generator** (no input) that fills the frame; `dynamic: true` because it moves with time.
- `modules/ripple.ts`: an **effect** (input `u0`), on the title, its `amount` keyframed.
- `modules/iris.ts`: a **transition** (inputs `u0`, the clip before, and `u1`, this one; `uProgress` 0 → 1), opening the warm plasma at 4 s.
- An effect module works inside one clip's `effects` or as an adjustment clip; a transition in any clip's `transition`.
