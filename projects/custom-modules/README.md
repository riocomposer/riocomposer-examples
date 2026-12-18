# Your own modules

A module is a TypeScript file in `modules/` (the workspace's, shared, or a project's own): `import { defineModule, z } from "rio"; export default defineModule({ kind: "visual", title, params: z.object({...}), draw })`. Its params' schema drives `rio check`, the Inspector and the agent. `draw` paints with a 2D canvas context and returns its size; `x`, `y`, `scale`, `rotation`, `opacity` (from `TRANSFORM_PARAMS`) are applied by the compositor.

- `modules/bar-chart.ts` (workspace): bars that grow with `progress`, bound here to the clip's first 2.5 s.
- `modules/badge.ts` (workspace) is a blue circle; `projects/custom-modules/modules/badge.ts` has the same name, so this project draws its own orange badge instead (a project module **shadows** a workspace one).
- `projects/custom-modules/modules/spinner.ts` says `dynamic: true`: it moves with time on its own, so it is redrawn every frame (other layers are cached while their params stay the same).
- Module code runs only in a **trusted** workspace: the app asks, and the CLI runs it unless `--no-modules`.
