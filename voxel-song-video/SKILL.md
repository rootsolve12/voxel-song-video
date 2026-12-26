---
name: voxel-song-video
description: Make a vertical Minecraft-style (voxel) 3D lyric video from a song. Block characters act out each line, and the words build themselves from blocks as they are sung. Use when someone gives a song and asks for a Minecraft, voxel or block-style music or lyric reel, or asks to change one made with this skill.
---

# Voxel song video

Output: 1080x1920, 30 fps, the length of the song. Three.js drawn on a canvas, rendered frame by frame by HyperFrames (`npx hyperframes`). Reply in the person's language.

## Order of work

1. **Song.** Use the file the person gives. Ask for lyrics if they have them; they are more reliable than transcription.
2. **Timing.** Once: a Python 3.10-3.12 venv with `pip install -r scripts/requirements.txt`. Then `python scripts/transcribe.py song.mp3 hi`. It prints every word with its time, once from the vocals and once from the full mix. Spelling comes from the person's lyrics, time from the script. List the words you are unsure of.
3. **One idea per line.** For each line write: place, time of day, what each character does, face, one prop, camera. Show the meaning, not only the noun. Keep each frame minimal: characters, one prop, sky.
4. **World.** Copy `templates/sky` (clouds, moon, stars, pink and purple) or `templates/city` (towers, metro, neon, scooter) to a new project folder, put the song at `assets/song.mp3`, set `data-duration` in `index.html` (twice) and the two end times in `film.js` (search for the old duration).
5. **Storyboard.** Take one still per scene with `scripts/stills.sh`, look at them, fix them, and lay them out in one image with scene number, time, line and idea. **Send it and wait for approval.** Do not render before that.
6. **Acting.** After approval add movement to every scene. A still pose with a drifting camera looks dead.
7. **Check.** One still per second of the whole film. Fix what is cropped, hidden or unreadable.
8. **Render.** `npx hyperframes render --fps 30 --quality high -o ../video.mp4`. Then check length, size, sound against the song, and black frames. Make a small copy with ffmpeg (`-crf 24`) for sharing.

## Where things are

`templates/sky` is the newer and cleaner base. Everything is a pure function of time `t`: no timers, no unseeded random.

- `base.js`: seeded random, easing, `Batch` (thousands of boxes in one mesh), `bx` (one box).
- `sky.js`: the world. Scene n is built around x = n*150, so scenes never see each other. `MOOD` holds sky, fog and light colours.
- `cast.js`: `person('g'|'b')`, clothes and hair, `faceTex` (eyes: open wide happy closed wink heart sad tear sleepy narrow; mouths: s1-s5 laugh o frown flat pout tongue).
- `film.js`: `SC` scenes (start, mood, camera, look, poses, faces), `PH` words, `AC` acting per scene, `CM` and `WD` camera moves and whip directions, `act` props.
- `PH` row: `[reference time, leave time, depth, follow, [[height, width, [word, sung at, colour], ...]]]`. Follow `'c'` makes the words ride with a moving camera. Width is the share of the frame the row fills: about .45 for one short word, .8 for a full line. The templates hold placeholder words.
- Pose fields: `ar al` arms forward, `arz alz` arms out, `fr fl` elbows, `lr ll` legs, `kr kl` knees, `hx hy hz` head (hx negative looks up), `tx tz` body, `ry` turn.
- `assets/vox.js`: Three.js 0.187, postprocessing and N8AO in one file. Keep three below 0.188.

`templates/city` keeps the same ideas in `world.js`, `cast.js` and `film.js`, with `SHOTS` for the camera and `GK BK GF BF` tracks for poses and faces.

## Look

- Bright sky and strong fill light, soft shadows, bloom only on lights, stars and the moon. Ten sub-frames per frame give the motion blur and clean edges.
- Two or three main colours, for example pink, purple and cream. Clothes stand out from the sky.
- Characters: big heads, clear faces, stylish grown-up clothes. A close-up on every line about a feeling.
- Words sit in the top third, two rows at most, each appearing when it is sung.
- Scene changes are fast camera whips of about 0.6 s. Vary the direction.

## Mistakes already made, avoid them

- White words over a moon or cloud vanish: use deep purple or pink there, or make the moon smaller.
- Props drift in front of words or faces: check stars, birds, hearts and bubbles.
- A 9:16 frame is narrow: two people need about 6 units of width, so move the camera back.
- An arm on the partner's side hides the partner's face: use the outer arm.
- Sad brows slope up to the middle. The other way reads as angry.
- `assets/latin.woff2` has no Hindi letters and `assets/mukta.woff2` has no English ones. `index.html` picks the font; the wrong one falls back to a Times-like face.
- A blank white frame is a script error: open the page in headless Chrome and read the console.

## Song rights

The person needs the right to use the song. Tell them that a film or label song can be muted or claimed on Instagram and YouTube.
