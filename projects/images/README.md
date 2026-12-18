# Images

The built-in `image` module draws a picture from the project's `assets/` first, then the workspace's.

- The landscape is a **workspace** asset (`assets/landscape.svg`, shared by every project); the star is this **project's** own (`projects/images/assets/star.svg`). Both are written `"assets/..."`.
- The same picture in three 400×400 boxes: `fit: "contain"` shows all of it, `"cover"` fills the box and crops, `"fill"` stretches.
- Give `width`, `height` or both; with one, the other follows the picture's shape.
- A missing picture draws nothing and is reported by `rio check` and in the viewport.
