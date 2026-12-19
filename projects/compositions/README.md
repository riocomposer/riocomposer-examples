# Compositions and beats

A long video is assembled from pieces. A **composition** is a timeline built once (here the cement chart, `timelines/cement-chart.rio.json`) and placed on another timeline as **one clip**, with `"module": "cement-chart"`. Its **beats** let the timeline placing it say when each stage happens: China, then India, then the rest, each on its word in the narration.

## What to look at

- **The Compositions widget** (left bar, the clapperboard): *Main timeline* and *cement-chart*, with its length and 5 beats. Click *cement-chart* to edit it; the timeline shows a breadcrumb back to *main*. Its beat markers are green, with a ⏭ icon.
- **0 – 9.3 s, `chart-straight`:** the chart placed with no beats. It plays straight through, as built.
- **10.5 – 25 s, `chart-on-words`:** the same chart with `"beats"` on the script's markers (`China{#china}`, `India{#india}`…). It plays up to a beat and **holds** there until the word is spoken:
  - at 11.5 s only the title shows (waiting for “China” at 12 s);
  - at 14.9 s China is in, India waits for its word at 15 s;
  - at 15.6 s India's bar is growing.
- **The clip on the timeline** shows a green tick at each beat. Select it: the Inspector has a **Beats** section, one field per beat (seconds from the clip's start, or a marker such as `india - 0.2`), and an *Edit cement-chart* button. Double-click the clip to open the composition.

## How it is built

- In the composition, a marker with `"beat": true` is a beat. What happens after it is anchored to it: `"start": { "at": "marker:india" }`.
- The placing clip says when each beat comes: `"beats": { "india": { "at": "marker:india" } }`, or seconds from its start. A beat with no time is played straight through.
- It holds on the frame before a beat, so what starts at the beat first shows on the word. A beat that comes before the composition reaches it cuts what leads up to it (`rio check` warns).

## Try it

- Change a word's time in `narration/words.json` (say India to 16.5): India waits longer, and everything after it moves.
- Drag *cement-chart* from the Compositions widget onto the timeline, or press its **+**: it is placed at the playhead with its natural length.
- In `cement-chart`, double-click a marker to make it a beat or a plain marker again.

```sh
rio timeline compositions --at 14    # the chart's layers inside the clip, holding before India
rio snapshot compositions --at 11.5,14.9,15.6
```
