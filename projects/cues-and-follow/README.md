# Cues and follow

A marker can carry a **cue**: values for params, by name (ADR 0024). In the script: `the middle{#middle x=760 width=400 height=400}`; on the timeline: `"cue": { "x": 860 }` on a marker. A param written `{ "follow": "cues", "transition": 0.6, "initial": 200 }` takes each cue's value in time order, arriving on the cue.

- The square's `x`, `width` and `height` follow cues: three come from words in `script.md`, the last from the timeline marker `home`.
- `transition` is how long each move takes; `lead` (default: the transition) how early it starts; `ease` how it moves.
- Rewrite the script and the square still moves on the same words.
- A module can draw the move itself: `silicon`'s world map flies between countries from `focus` cues.
