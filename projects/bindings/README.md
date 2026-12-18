# Bindings

A param can follow a source instead of keyframes: `{ "bind": "clip.progress", "map": { "from": [0, 1], "to": [40, 1600] } }`. `map` turns the source's range `from` into `to`, linearly.

- `clip.progress`: 0 → 1 over the clip. The green bar's `width` fills the rail.
- `time`: seconds on the timeline. The blue bar turns 90° a second.
- `clip.time`: seconds since the clip started. The red square starts at 2 s and fades in over its own first two seconds.

More sources (the narration's loudness, a word's progress) come with narration in M3.
