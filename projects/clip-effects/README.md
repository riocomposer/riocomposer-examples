# Effects on a clip

`effects` on a clip are shader passes on that clip's picture, in order: `"effects": [{ "module": "grade", "params": { "saturation": 0 } }, { "module": "blur" }]`. Their params can be keyframed like any other.

- Built in: `blur` (`radius`), `vignette` (`amount`, `softness`) and `grade` (`saturation`, `brightness`, `contrast`).
- Top left the blur's radius is keyframed; bottom right two effects are stacked.
- An effect only touches its own clip. To filter everything below a point in the stack, use an adjustment clip (see `adjustment-clips`).
- Write your own as a shader module (see `shader-modules`).
