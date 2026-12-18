# Narration markers

Markers live in the script, right after their word: `…on its word{#word}.` A clip anchored to `marker:word` comes in when that word is spoken, and stays on it when the line is rewritten (ADR 0017).

- `script.md` has three markers: `word`, `voice`, `hand`. Each caption starts 0.2 s before its word.
- `narration/words.json` holds when each word is spoken. Here it is **hand-made** (one word every 0.36 s) to stand in for a voice; from M3 the voice and align steps write it.
- Rewrite the script (add a sentence before "When you rewrite") and update the words: the captions move with their words. `rio timeline narration-markers` shows the times.
