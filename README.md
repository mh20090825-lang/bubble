# bubble

Assets for the satisfyingfindss TikTok slideshows. Each post = `s1/NNN.jpg` (unique captioned photo) + `s2.jpg` (shared text slide).

- `captions.txt` — 180 captions, line N = `s1/N.jpg`. No repeats.
- `base.png` — uncaptioned base photo. `render/render.py START END` stamps captions onto it (Chrome + Pillow).
- 001-090: main scheduled queue (topped up by a scheduled task; wraps to 001 after 090).
- 091-180: extra posts kept as Buffer drafts (refilled when drafts drop to 5; wraps to 091 after 180).
