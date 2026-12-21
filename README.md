# Rio examples

The official examples for [Rio](https://github.com/riocomposer/riocomposer), the AI video editor. This folder is one Rio workspace: every project in `projects/` shows one feature, and each has a `README.md` saying what to look at.

Open it in the app with `rio .`, or try the projects from the command line:

```sh
rio check                                   # every project, every problem
rio timeline keyframes --at 2               # what is on screen at 2 s, as text
rio snapshot transitions --at 2.9 -o x.png  # one frame as a PNG
rio render html-clips -o html-clips.mp4     # the whole video
```

Modules are code, so Rio asks before it runs this workspace's (the app asks once; the CLI runs them unless you pass `--no-modules`).

## The demos

| Project | Feature |
|---|---|
| [`workspace-memory`](projects/workspace-memory) | Remember the selected project and timeline divider across restarts |
| [`shapes-and-text`](projects/shapes-and-text) | The built-in `rect` and `text` modules |
| [`images`](projects/images) | The built-in `image` module: project and workspace assets, `fit` |
| [`keyframes`](projects/keyframes) | Keyframes and every ease; the transform params |
| [`bindings`](projects/bindings) | Params bound to `time`, `clip.time` and `clip.progress` |
| [`anchors-and-markers`](projects/anchors-and-markers) | Timeline markers; clips and keyframes anchored to markers and to other clips |
| [`narration-markers`](projects/narration-markers) | Markers in `script.md`, timed by the narration's words |
| [`cues-and-follow`](projects/cues-and-follow) | Markers that carry cues; params that `follow` them |
| [`silicon`](projects/silicon) | Cues driving a module: the world map flies from country to country |
| [`compositions`](projects/compositions) | A timeline built once and placed as one clip; beats that hold it until a word in the narration |
| [`transitions`](projects/transitions) | `crossfade`, `wipe` and `slide` |
| [`clip-effects`](projects/clip-effects) | `blur`, `vignette` and `grade` on a clip, keyframed and stacked |
| [`adjustment-clips`](projects/adjustment-clips) | An effect module as a clip, filtering every track below it |
| [`custom-modules`](projects/custom-modules) | Your own TypeScript modules: workspace and project modules, shadowing, `dynamic` |
| [`shader-modules`](projects/shader-modules) | Your own GLSL modules: a generator, an effect and a transition |
| [`html-clips`](projects/html-clips) | HTML pages as clips: CSS variables, `data-rio-text`, CSS animations |
| [`hyperframes-page`](projects/hyperframes-page) | An unchanged HyperFrames page with its own GSAP timeline, as a clip |
| [`agent-over-mcp`](projects/agent-over-mcp) | Claude Code (or any MCP client) editing a project through Rio's commands, with your OK |
| [`agent-backends`](projects/agent-backends) | The chat on pi, Claude Code or Codex, chosen by `agent.backend`; the same window on each |
| [`b1-moving-square`](projects/b1-moving-square) | Benchmark B1, the moving square, built natively for the HyperFrames comparison |
| [`b2-explainer-beat`](projects/b2-explainer-beat) | Benchmark B2, a 30 s title, growing bar chart and closing line (no narration yet) |

`explainer-1` and `moving-square` are scratch projects as `rio new project` makes them.

Shared by the projects: `modules/` (the world map, the bar chart, the badge) and `assets/` (the landscape picture).

## Adding a demo

Every Rio feature gets a demo here when it lands. From this folder:

1. `rio new project <feature>`, then build the timeline (and any modules) that show the feature, and nothing else.
2. Write `projects/<feature>/README.md`: what the feature is, what to look at and when, and what to change to see it respond.
3. Add a row to the table above.
4. `rio check` must report no problems, and `rio snapshot <feature> --at …` must show what the README says.
5. Write `projects/<feature>/scenario.json`: the feature used as a person would use it (click, drag, type), with what must happen. Riocomposer's `npm run e2e` replays every scenario in a fresh app on a copy of this workspace (ADR 0029 in the riocomposer repo), and Claude Code's `rio_run_scenario` runs one.

## Scenarios

A `scenario.json` lists steps. Each is something to do (`click`, `drag`, `press`, `type`, `fill`, `run` a command, `screenshot`) or to expect (`visible`, `text`, `command`, `file`, `model`, `noErrors`). Elements are named as a person would name them: `{ "role": "button", "name": "title", "in": { "widget": "rio.timeline" } }`. `model` scripts the agent's replies, so a scenario can test what the agent does without a real model. These demos have one: `html-clips`, `keyframes`, `adjustment-clips`, `anchors-and-markers` (the agent adds a marker after you approve it), `compositions` (open one, make a beat, drag it onto the timeline, time a beat in the Inspector) and `agent-over-mcp` (an outside agent's change waits for OK; a `run` step with `"wait": false` goes on while the call waits).
