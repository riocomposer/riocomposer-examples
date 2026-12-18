# Anchors and timeline markers

A time can be seconds or an **anchor**: `{ "at": "marker:intro" }`, `{ "at": "clip:title.end", "offset": 0.25 }`, `{ "at": "clip:<id>.start" }`. Things anchored keep their place when what they follow moves.

- Three **timeline markers** (`markers` in the timeline): `intro` at 1 s, `reveal` at 3.5 s, `outro` at 6 s. They show under the ruler.
- The title starts on `intro`; the subtitle 0.25 s after the title ends; the last line 0.3 s before `outro`.
- The box starts on `reveal`, and its `x` keyframe lands on `outro`: a keyframe's `t` can be an anchor (an absolute moment).

Drag `outro` along the ruler: the box's move and the last line follow. `rio timeline anchors-and-markers` prints every resolved time.

## Scenario

`scenario.json` replays this demo as a person would use it. See the repository README.
