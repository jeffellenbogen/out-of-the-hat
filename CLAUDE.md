# Out of the Hat

A phone-first web app that gives clues (a random person, place or thing) and a 1-minute timer for charades, Pictionary and other guessing games. Installed from GitHub Pages with Safari's **Add to Home Screen**; iPhone is the main target.

Live site: https://jeffellenbogen.github.io/out-of-the-hat/ (GitHub Pages, deployed from `main`, root folder).

## Workflow

- Work happens locally in this folder. Preview on localhost before anything goes to GitHub.
- Don't push to `main` directly. Make a branch, commit, and push the branch and open a PR only when Jeff says it's ready. Merging the PR makes it live on Pages.
- Commit as `Jeff Ellenbogen <9710376+jeffellenbogen@users.noreply.github.com>`. Never use a personal or school email in commits or files; the repo is public.
- Jeff prefers short replies.

## Files

- `index.html` is the whole app: markup, styles, clue lists, sound engine. No build step, no dependencies.
- `manifest.webmanifest`, `icons/` and `sw.js` make it installable and offline-capable.
- `tools/` holds dev-only helpers that the app doesn't load:
  - `make-icons.js` renders the PNG icons from `icons/icon.svg`.
  - `export-logo.js` exports a unicorn design from `tools/icons.html` to `icons/icon.svg` and to the header logo in `index.html` and `tools/sounds.html`.
  - `sounds.html` auditions the six sound styles.
  - `icons.html` shows the icon design options that were considered.
  - The `.js` tools need Playwright: `npm i -D playwright` (`node_modules/` is gitignored).

## Preview and test

- Serve the folder: `python3 -m http.server 8000`, then open http://localhost:8000. The service worker only registers on https, so localhost always shows the latest files.
- Check at iPhone size (390px wide): no horizontal scrolling and no console errors, and play a full round.
- Sounds use the Web Audio API. Headless browsers can't judge how they sound, so ask Jeff to listen on a real phone.

## Version

The version label (`<p class="version">`) sits under the sound picker on the home screen in `index.html`. That is the only place it appears. Bump it with every shipped change.

## When changing cached files

Bump `CACHE` in `sw.js` (`out-of-the-hat-v2` → `v3`, and so on) whenever `index.html`, the manifest or the icons change, so installed copies pick up the update.

## How the app behaves (keep these unless asked)

- **Choose a topic** pulls a random clue. The category is shown prominently ("Tell them it's a …" / "an Action"), and the 1:00 clock starts at once, with no start button.
- Four categories, equally likely: Person, Place, Thing, Action.
- Clues (`CLUES` in `index.html`):
  - Every category has Easy, Medium and Hard lists.
  - Players are 6 and up. Easy must suit a 6-year-old: concrete and familiar. Hard can be more specific but should still be something you can act or draw.
  - No named characters or real people (no Elsa, Mario, Santa and so on). No brand names.
  - "(act)" marks a clue that only works for acting; "(draw)" one that only works for drawing. Leave everything else untagged.
- Home-screen settings, remembered in `localStorage`:
  - **Level**: Easy (default), Medium, Hard or Mix.
  - **Game**: Act, Draw or Either (default). Act skips "(draw)" clues; Draw skips "(act)" clues.
- Clues already played are remembered in `localStorage` (`hat-played`), so nothing repeats, even after the app reloads, until that category's pile has all come up. The home screen shows how many are left.
- The card shows the clue's level in a small chip on the category band.
- The home screen must fit without scrolling on a 375×667 iPhone. The big button shrinks on short screens to make room.
- **Spin again**: once per round, only in the first 15 seconds. It does not reset the clock.
- The clock is yellow. The last 10 seconds show huge red numbers.
- **Hide clue** is a toggle on the card, so the phone can lie face up for everyone to watch the clock.
- **Got it!** / **Give up this round** end the round. A result stamp lands in the card's bottom-right corner, clear of the clue, with an ink texture and a slightly different tilt each round.
- Sound is on by default, with a mute toggle in the header. Cues: chime at 0:10, beeps at 3-2-1, alarm at 0:00.
- Six sound styles: Stage Bell (default), Game Show, Arcade, Kitchen Timer, Stadium, Marimba. The choice is saved in `localStorage`.
- Screen Wake Lock keeps the phone awake during a round.
- iOS details that matter:
  - `navigator.audioSession.type = "ambient"`, so the silent switch mutes the app (Jeff chose this over "playback").
  - Resume the AudioContext whenever its state isn't `running`; iOS uses `interrupted`.
  - Safe-area padding goes on `body`, not `html`, so the background runs under the home bar with no dark band.
  - Status bar style is `default`, not `black-translucent`: iOS 26 blurs anything drawn under the status bar. The invisible `.edge-guard` strip at the top also tells iOS to skip that blur. iOS reads the status-bar tag only when the icon is added, so test changes to it with a fresh install.
  - `touch-action: manipulation`.
  - No text selection or callouts.

## Look

- Night-stage theme: velvet `#2b0e20` background, marquee-bulb gold `#ffc23d` accents.
- Fonts: Bungee for headings, Atkinson Hyperlegible for body text.
- Subheading: "Clues and a timer for tons of guessing-game fun!"
- Logo and app icon: design **B2** in `tools/icons.html`.
  - An upside-down black magician's top hat with a gold rim and a red band.
  - A unicorn peeks out, facing right: only the top of a horse-like head, pointed ears and a rainbow horn.
  - Pastel pink and lavender mane, mint forelock, no eyes.
- After changing the icon artwork:
  1. `node tools/export-logo.js B2`
  2. `node tools/make-icons.js`
  3. Bump `CACHE`.
