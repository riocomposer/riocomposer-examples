# Making videos in this Rio workspace

This folder is a Rio workspace: projects share the modules, assets and skills here.

- `projects/<name>/project.rio.json` — size, fps, and which timeline and script the project uses.
- `projects/<name>/timelines/main.rio.json` — tracks of clips. Each clip has a `module`, a `start`, a `duration` (seconds) and `params`. The first track is drawn at the back.
- `projects/<name>/script.md` — the narration. Put a marker right after a word: `one of them is Brazil{#brazil}.` Anchor anything to it with `{ "at": "marker:brazil", "offset": -0.4 }`, and it stays on that word when the script is rewritten.
- A time is seconds, or an anchor: `marker:<id>`, `clip:<id>.start`, `clip:<id>.end`, with an optional `offset`.
- A param is a value, `{ "keyframes": [{ "t": 0, "value": 0 }, { "t": 1, "value": 100, "ease": "inOut" }] }` (t is seconds from the clip's start, or an anchor) or `{ "bind": "clip.progress", "map": { "to": [0, 100] } }`.
- `modules/*.ts` — reusable modules: `import { defineModule, z } from "rio"; export default defineModule({ kind: "visual", title, params: z.object({...}) })`. A project's own `modules/` can shadow one with the same name. Built in: rect, text, image.
- Effects and transitions are shader modules (`shader: "void main() { o = texture(u0, uv); }"`; number params arrive as `u<Name>`). On a clip: `"effects": [{ "module": "blur", "params": { "radius": 8 } }]` and `"transition": { "module": "wipe", "duration": 0.8 }` (how it arrives over the clip before it on its track). An effect module used as a clip filters every track below it. Built in: blur, vignette, grade; crossfade, wipe, slide.
- A marker can carry a cue, `Brazil{#brazil focus=BR}`, and a param written `{ "follow": "cues" }` takes each cue's value on its word.
- `modules/*.html` (or `modules/<name>/index.html`) — an HTML page as a clip, drawn full-frame by Chromium; best for text, layout and charts. Declare it in `<script type="application/json" id="rio-module">{ "title": "...", "params": { "heading": { "type": "string", "default": "Hi" }, "lift": { "type": "number", "default": 0 } } }</script>`. Each frame Rio sets every param as a CSS variable on `:root` (`calc(var(--lift) * 1px)`), plus `--rio-time` and `--rio-progress`; fills `[data-rio-text="heading"]` with the param; and moves CSS animations and the GSAP timelines in `window.__timelines` to the clip's time. Use 2D transforms only, and no network URLs: copy libraries and pictures into the workspace. Scripts run only in a trusted workspace.

Check your work with the `rio` command:

- `rio check` — every problem, with the file and the path inside it. Fix them all.
- `rio timeline <project>` — the timeline as text with resolved times; `--at <seconds>` shows what is on screen then.
