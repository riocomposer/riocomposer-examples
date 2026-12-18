# HTML clips

An HTML page in `modules/` is a module (ADR 0028), drawn full-frame by Chromium: what HTML is best at (text, layout, charts) with Rio's timeline, effects and transitions on top.

- Declare it in `<script type="application/json" id="rio-module">{ "title": "...", "params": { "lift": { "type": "number", "default": 0 } } }</script>`. Params are JSON Schema; `rio check`, the Inspector and the agent use them. `x`, `y`, `scale`, `rotation` and `opacity` are added by Rio.
- Each frame Rio sets every param as a CSS variable on `:root` (`transform: translateY(calc(var(--lift) * -1px))`), plus `--rio-time` and `--rio-progress`; fills `[data-rio-text="heading"]` with that param; and moves CSS animations to the clip's time (the badge pulses).
- `title-card`: `lift` and `opacity` keyframed, a `blur` effect keyframed on the page, a CSS background from `assets/dot.svg`.
- `share-bar`: arrives with a `wipe`; its `share` is bound to the clip's time, so the bar fills.
- Use 2D transforms only (`rio check` warns about 3D ones) and no network URLs. A page's scripts run only in a trusted workspace; without them it still draws.
- `RIO_HTML_CAPTURE=fallback rio snapshot html-clips --at 2` draws with the fallback used where HTML-in-canvas is missing.

## Scenario

`scenario.json` replays this demo as a person would use it. See the repository README.
