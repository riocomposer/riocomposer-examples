# A HyperFrames page as a clip

A HyperFrames page works as a Rio clip unchanged: copy its folder into `modules/` (a folder with an `index.html` is one module, named after the folder; its other files are its own).

- `modules/moving-square/index.html` is the HyperFrames "moving square" project as it was, with GSAP copied next to it (`gsap.min.js`, under GSAP's no-charge standard license) so it renders offline. Only its comments were corrected (they described an older 10 s version).
- Its GSAP timeline is 1.5 s (the square goes right and back twice); the clip is 3 s, so the page then rests on its last frame.
- Rio provides the HyperFrames host contract: `window.__timelines` exists before the page's scripts run, and every timeline in it is moved to the clip's time each frame (with GSAP's 3D transforms off, which Chromium would not repaint).
- Rio's own things work on it: a `vignette` effect on the page and a `text` clip on top.
- Its script runs only in a trusted workspace; untrusted, the page draws with the square at rest.
