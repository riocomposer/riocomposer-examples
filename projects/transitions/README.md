# Transitions

A clip can say how it arrives over the clip before it on the same track: `"transition": { "module": "wipe", "duration": 0.8, "params": { "angle": 90 } }`. During those first seconds the previous clip keeps showing (its last frame held if it has ended) and the shader blends from it to this clip.

- Built in: `crossfade`, `wipe` (`angle`, `softness`) and `slide`. Five full-frame clips show each one, the wipe twice.
- The Inspector's Transition section sets the module and its length; on the timeline the transition shows as a ramp at the clip's start.
- Write your own as a shader module (see `shader-modules`).
