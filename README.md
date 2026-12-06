# AETHER SURGE: Poki / CrazyGames build

A separate game from "Space Blaster": new name, new look, **no leaderboard, no server, no link to the first game**. Everything is saved on the player's device (or in the portal's save system on CrazyGames).

## The "one more run" loop (what keeps players inside)
1. **Run:** endless 3D shooter, camera behind the ship, the ship fires by itself.
2. **Level up in the run:** kills drop 💠 gems. Every level you pick **1 of 3 random powers** (16 powers, stackable: multi shot, homing missiles, orbit blades, chain lightning, shield pulse, magnet, crits, blast rounds, frost aura, regen...). Free **Reroll** once per run. Each run plays differently.
3. **Sectors + bosses:** a boss every ~75 s. Beating it starts the next sector (new colors, harder) and gives a bonus power. 3 boss attack styles (fan, meteor rain, lane laser).
4. **Cores 🔷:** earned every run (more for time, kills, sectors). Spend them in the **Workshop** on permanent upgrades (hull, damage, fire rate, magnet, XP, cores, starting powers, second chance) and on 4 **ships**.
5. **Run modes:** Glass Cannon, Swarm, Bullet Storm, Blitz, Giants (more cores, harder). They **unlock by number of runs played** (3, 5, 8, 12, 16).
6. **Daily challenge:** one special mode + forced power per day, a **streak** with bonus cores.
7. **Goals:** 21 goals with core rewards. The result screen always shows **"Next unlock" with a progress bar** so there is always something close.
8. **Rewarded ad button** ("Double cores") appears only when a portal SDK is present.

## Folder
```
game/            <- the build you upload (index.html must be at the root of the zip)
  index.html  style.css
  js/platform.js   (Poki / CrazyGames / standalone wrapper)
  js/game.js       (the whole game, ~49 KB)
  lib/three.min.js <- YOU MUST ADD THIS (see step 1)
  assets/          (icons)
store-assets/    <- cover images / icon for the portal listing (NOT part of the build)
```

## Step 1: add the 3D engine (required)
Download https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js and save it as `game/lib/three.min.js`.
(Without it the game falls back to loading it from the internet, which works for testing but **portals may reject it**.)

## Step 2: test on your computer
Open a terminal in the `game` folder and run `python -m http.server 8000`, then open http://localhost:8000. Or upload the folder to GitHub Pages to test on your phone.
Check on **phone portrait**, **phone landscape**, and **laptop**.

## Step 3: publish
**Poki** (developers.poki.com): create a developer account, add the SDK tag in `index.html` (uncomment the Poki line), zip the **contents of `game/`** (so `index.html` is at the root of the zip), upload, test in their preview/inspector, submit.
**CrazyGames** (developer.crazygames.com): create an account, uncomment the CrazyGames SDK line instead, zip the contents of `game/`, upload, use their preview. For the "Full launch" they want the game to **start directly in gameplay**: set `const AUTOSTART=true;` near the bottom of `js/game.js`.
Use **only one** SDK tag per build. The game detects it automatically (ads between runs, rewarded button, gameplay start/stop, loading finished, cloud save on CrazyGames).

What the portals asked for when I checked their docs (please re-check the current rules in your dashboard): small first download (Poki: under about 8 MB, this game is about 1 MB), no splash screens or links to other websites, only the portal's ads, touch controls on phones and keyboard instructions on desktop (done), no page scrolling from the game (done), and several languages (English, Spanish, Portuguese, French are included; button on the home screen).

## Before you submit
- Replace `store-assets/` with **real screenshots** of the game (the images there are simple placeholders).
- Check the name "Aether Surge" is free to use (search the portals and the web). It is one constant of text in `index.html`, `js/game.js` and the images.
- Ask a native speaker to check the Spanish, Portuguese and French texts.
- Play it a lot on a real phone. I could only test the code with scripts, **not on a real screen**, so the balance numbers (enemy health, cores, prices) are my best guesses.

## Where to tune things (top of the data section in `js/game.js`)
`MU` run modes · `TH` sector colors · `PK` powers · `UP` workshop upgrades (base price `b`, growth `f`) · `SH` ships · `GL` goals. Level-up speed: search `r.need=`. Enemy health: search `spawn(`.
