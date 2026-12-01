# bubble

Assets for the satisfyingfindss TikTok slideshows. Each post = `s1/NNN.jpg` (unique captioned photo) + `s2.jpg` (shared text slide).

- `captions.txt` — 180 captions, line N = `s1/N.jpg`. No repeats.
- `base.png` — uncaptioned base photo. `render/render.py START END` stamps captions onto it (Chrome + Pillow).
- 001-090: main scheduled queue (topped up by a scheduled task; wraps to 001 after 090).
- 091-180: extra posts kept as Buffer drafts (refilled when drafts drop to 5; wraps to 091 after 180).

## One-slide posts (from Dec 1, 2026)
Posts are now ONE image: `one/NN.jpg` (01-10), a Gemini photo of an object wrapped in bubble wrap with the old slide-2 text
(Pause: pop / Comment: weird pop 👽 / Share: Big pop / Follow: LOUD POP 💥) in TikTok Sans 700, white with black outline.
Sources and renderer in `one/src/` (`render.html` + `shot.js`, Playwright). To add more, drop a new background in `one/src/`,
add its name to `shot.js`, render, and save as the next `one/NN.jpg`. `s1/`, `s2.jpg` and `captions.txt` are the old two-slide format.

## Two-slide posts again (from Dec 1, 2026, evening)
Mason switched back to two slides. Each post = `two/NNN.jpg` (slide 1) + `s2.jpg` (slide 2, unchanged).
`two/NNN.jpg` is caption line N of `captions.txt` stamped (same style as `s1/`) on a Gemini photo from `one/src/`
(001-090 use photo ((N-1)%10)+1, 091-180 use ((N+4)%10)+1). Render with `render/render_two.py START END`.
Numbering is the same as before: 001-090 main queue, 091-180 drafts. `s1/` and `one/NN.jpg` are kept but no longer used for new posts.

## Dec 1 2026: per-account content (views fix)
- Each account now has its own slide 2 (`s2/a1_1-3.jpg`, `s2/a2_1-3.jpg`, `s2/a3_1-3.jpg`, rotate through them) and its own post-text caption file (`captions/a1.txt`, `a2.txt`, `a3.txt`). Nothing is shared across accounts.
- Slide-1 number ranges are fixed per account: account 1 = 001-030 queue / 091-120 drafts, account 3 = 031-060 / 121-150, account 2 = 061-090 / 151-180.
- Style test: account 1 keeps the Gemini photos (`two/NNN.jpg`, control). Accounts 2 and 3 use plain bubble-wrap texture photos with grain and TikTok-style text (`real/NNN.jpg`, rendered by `node render/render_real.js`).
