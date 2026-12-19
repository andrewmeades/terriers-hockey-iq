# Orillia Terriers U11 Select — Hockey IQ & NHL Card Collector

A free, zero-backend, mobile-first hockey positioning trainer and NHL card collector built for the **Orillia Terriers U11 Select** team.

## Files Included
- `index.html` — Main app page
- `styles.css` — Terriers Teal & Black mobile arena styling
- `plays.js` — Full-ice playbook (**65 scenarios**: 5 Team Set Plays + 20 D-Zone + 20 Neutral Zone + 20 O-Zone)
- `cards.js` — 2026-27 NHL Collector Cards (official NHL headshots + jersey fallback)
- `audio.js` — Pure Web Audio API hockey arena soundtrack (Zombie Nation–style pack chant, Organ CHARGE!, NHL Goal Horn, Coach Voice)
- `app.js` — Game engine, Overtime Redemption, Pro Shop, Starting 6, and 3-Layer Save Shield (`OT2-` Locker Key + Parent Email Backup)
- `logo.png` — Orillia Terriers crest

## How to Host on GitHub Pages
1. Create a new **Public** repository on GitHub (e.g., `terriers-hockey-iq`).
2. Click **Add file → Upload files** and drag all 7 unzipped files directly into the root of the repository, then click **Commit changes**.
3. Go to **Settings → Pages**.
4. Under **Build and deployment → Branch**, select **`main`** and **`/ (root)`**, then click **Save**.
5. Wait ~60 seconds and share your permanent link (`https://<your-username>.github.io/terriers-hockey-iq/`) with the team!

## Coach's Bench Codes (Built-In)
- `TERRIERS` — Gold All-Star Pack + 50 Pucks
- `RIMAROUND` — Gold All-Star Pack + 40 Pucks
- `HOUSE` — Gold All-Star Pack + 25 Pucks
- `BOXPLUS1` — Ice Pack + 75 Pucks
- `STOLARZ41` — Maple Leafs Fan Pack + 41 Pucks
- `BREAKOUT` — Guaranteed NEW Card Pack + 25 Pucks
- `FINN83` — Gold All-Star Pack + 83 Pucks
- `WINNING` — +150 Terrier Pucks

## Adding New Team Set Plays Later
Open `plays.js` directly on GitHub (click the pencil icon to edit), add a new play object inside `window.TEAM_SET_PLAYS`, and commit! Every phone immediately gets the new play without losing any saved cards.
