# Out of the Hat

Clues and a timer for charades, Pictionary and other guessing games. Built for phones, iPhone first.

## How to play

1. Pick a **Level** (Easy, Medium, Hard or Mix) and a **Game** (Act, Draw or Either) on the main screen.
2. Tap **Choose a topic** to pull a person, place, thing or action.
3. Tell everyone the category, then act it out or draw it.
4. The 1-minute clock starts right away. You get one **Spin again** in the first 15 seconds, and the clock keeps running.
5. Tap **Got it!** when someone guesses, or **Give up**.

The phone remembers which clues you've played, so you won't see a repeat until you've been through them all.

The last 10 seconds show big red numbers. With sound on, a chime plays at 10 seconds, beeps at 3-2-1 and an alarm at 0. Pick a sound style on the main screen (Stage Bell is the default), or mute from the top corner. **Hide clue** on the card covers the answer so the phone can lie face up for everyone to watch the clock.

## Install on iPhone

Open the site in Safari, tap **Share**, then **Add to Home Screen**. It opens full screen like an app and works offline after the first visit.

If you hear no sound, check that the silent switch on the side of the phone is off.

## Files

| File | What it is |
| --- | --- |
| `index.html` | The whole app: markup, styles, clue lists and sounds |
| `manifest.webmanifest` | Home-screen name, colors and icons |
| `sw.js` | Offline support (network first, cache as fallback) |
| `icons/icon.svg` | Source artwork for the app icon |
| `icons/*.png` | Icons rendered from `icon.svg` |
| `tools/make-icons.js` | Re-renders the PNG icons after `icon.svg` changes |
| `tools/export-logo.js` | Exports a unicorn design from `tools/icons.html` to the app icon and header logo |
| `tools/icons.html` | Icon design options (B2 is the one in use) |
| `tools/sounds.html` | Audition page for the six sound styles |
| `CLAUDE.md` | Project notes for Claude Code sessions |

## Making changes

Edit `index.html`. No build step. To preview, serve the folder and open http://localhost:8000:

```sh
python3 -m http.server 8000
```

Work on a branch and open a pull request. Merging to `main` publishes the site.

After changing the icon artwork, export it and re-render the PNGs (needs Node and Playwright):

```sh
npm i -D playwright
node tools/export-logo.js B2
node tools/make-icons.js
```

When you change cached files, bump `CACHE` in `sw.js` so installed copies pick up the update.
