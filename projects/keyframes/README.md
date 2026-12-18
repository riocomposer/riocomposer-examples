# Keyframes and eases

Any param can be keyframed: `{ "keyframes": [{ "t": 0.5, "value": 420 }, { "t": 3.5, "value": 1700, "ease": "out" }] }`. `t` is seconds from the clip's start (or an anchor, see `anchors-and-markers`); `ease` says how the value arrives at that keyframe.

- 0.5–3.5 s: five squares make the same move with `linear`, `in`, `out`, `inOut` and `hold` (which stays put, then jumps).
- 3.8–5.3 s: `rotation` and `scale`, the transform params, keyframed too. They are applied on the GPU, so the square is drawn once and only placed every frame (the layer cache: the viewport says how many layers were drawn).
- 6.2–7 s: `opacity` fades everything out.

In the app:

- **On the timeline**, each clip bar shows small diamonds where it has keyframes. Click ▸ next to a track to open its rows: one per animated param (`x`, `rotation`, `scale`, `opacity`), every keyframe a diamond. Drag a diamond to move it (it snaps to the playhead, markers, clip edges and the row's other keyframes); click it and press Delete to remove it. The small curve between two diamonds is the ease of that move: click it to pick another. In a row's header, ‹ › go to the previous or next keyframe and ◆ adds one at the playhead (or removes the one there). `timeline.showKeyframes` opens every track at once.
- **Track controls**: the eye next to a track's name hides it (not drawn in the viewport or in renders; saved as `"hidden": true` on the track, undoable). Drag the right edge of the names column to widen it; double-click resets it.
- **In the Inspector**, select a square: keyframed params are marked ◆, and editing one sets the keyframe at the playhead.

## Scenario

`scenario.json` replays this demo as a person would use it. See the repository README.
