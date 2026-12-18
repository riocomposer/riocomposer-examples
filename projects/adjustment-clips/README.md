# Adjustment clips

An **effect module used as a clip** is an adjustment clip (ADR 0027): while it lasts, it filters everything the tracks below it drew; tracks above draw on top, untouched. It goes on any track.

- 1.5–4 s: a `grade` clip on the `adjust` track turns the landscape and the yellow title (below it) black and white; the red line (above it) stays in colour.
- 5–7.5 s: a `blur` clip, its radius keyframed.
- `timeline.addAdjustment` adds one at the playhead; the same module also works inside one clip (see `clip-effects`).

## Scenario

`scenario.json` replays this demo as a person would use it. See the repository README.
