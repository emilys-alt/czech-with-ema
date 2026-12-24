# Czech with Ema

Beginner Czech for English speakers, told as a story. Sixteen lessons: listen, read, talk, spot the pattern, write it, say it. Works offline once opened.

## On a phone
1. Open the site and wait for "Saved on this device".
2. Add it to the home screen, then open it from there.
3. Tap **Add recordings** and choose the private voice file. It is stored only on that device.

Without the voice file, the app uses the device's own Czech voice.

## Changing lessons
Edit `docs/lessons.js`, then run `python3 build.py` on a Mac. It records new lines with the macOS voice Zuzana (Premium) and rebuilds `docs/`, the voice file and a single-file offline copy. The recordings, voice file and offline copy are ignored by git and must stay private.

`node tests/content.js` checks the lesson data. `tests/walk.js` plays through every lesson in the browser.
