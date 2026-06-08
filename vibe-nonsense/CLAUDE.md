# Vibe Nonsense — Project Brief

## What this is
A chaotic, funny, intentionally unhinged mini-game website called Vibe Nonsense. The whole vibe is: someone with zero chill and maximum personality built this. It should feel handmade, slightly broken on purpose, and genuinely funny. Think meme energy meets actual good design underneath the chaos.

## Design direction
- Aesthetic: controlled chaos. Bold, oversized, slightly wrong. Like someone scrawled on top of a clean design. Inspired by sites like Kris Temmerman's portfolio — cartoon energy, handwritten annotations, characters that feel alive.
- Background: off-white or very light cream (#F5F0E8) — NOT dark. The chaos reads better on paper.
- Primary accent: toxic slime green (#7FFF00 or similar neon green)
- Secondary accent: hot pink (#FF2D78)
- Tertiary: deep brown/black (#1a0a00) for text and outlines
- Typography: mix two fonts. "Fredoka One" from Google Fonts for headlines (bouncy, chunky). "Inter" for body text. Both from Google Fonts.
- Illustrated elements: hand-drawn style border doodles, wobbly underlines, scrawled annotation labels with arrows (CSS only, no images needed for these)
- Animations: things wobble, shake, bounce. Buttons jiggle on hover. Results slam into view. Nothing is still.
- Layout: deliberately imperfect. Slight rotations on cards (-1deg, 2deg). Drop shadows that look stamped. Elements that feel like stickers.
- Tone: unhinged, chaotic, extremely online. Like the site itself is a main character. Self-aware humor. The UI talks back.
- Mobile responsive: yes, always.

## Site structure
- Homepage: big chaotic hero section with site name "VIBE NONSENSE" in massive Fredoka One, a unhinged tagline, and a big arrow pointing down to the games
- Games section: card grid. Each game is a sticker-style card with slight rotation, thick black border, drop shadow, emoji, title, one-line description, Play button
- Individual game view: each game loads below or replaces the grid (no separate pages yet, just conditional rendering)
- Footer: tiny, weird, funny. One line.
- **Design for future games from the start**: the game card grid must be built to easily accept new game cards. Use a games config array in src/data/games.js so adding a new game is just adding one object to the array. The grid should look good with 1 card, 4 cards, or 8 cards.

## Game 1: Excuse Generator — full spec
This is the ONLY game to build right now. Everything else is placeholder.

### How it works
- User selects a category: "Late to work", "Didn't text back", "Missed the gym", "Forgot a birthday", "Late on a deadline"
- Three randomized parts combine: [opener] + [middle] + [closer]
- Each category has minimum 10 openers, 10 middles, 10 closers — all weird, absurd, escalating in chaos
- Excuses should feel like they are written by someone who has completely lost the plot. Reference: interdimensional events, animals doing crimes, conspiracy-adjacent nonsense, extremely specific fake emergencies
- Regenerate button: new random combo, same category
- Copy to clipboard button
- Session counter: "You have generated X excuses and zero of them were believable"
- Result displays in a big quote block that animates in (slides or bounces)

### Tone examples for excuse fragments
Openers: "I was fully prepared to show up, but then—", "You have to understand the context here—", "Okay so this is going to sound fake but—"
Middles: "a raccoon stole my emotional support water bottle", "Mercury was in retrograde AND in my living room", "I got legally banned from three different Ubers in the same hour"
Closers: "and that's why the doctor said I need at least 4 more days", "so legally I cannot say more", "and I think we can all agree that's a valid reason"

## Code rules
- Tailwind CSS only for styling. Extend config with all custom colors and fonts.
- Component-based: every section is its own file in src/components
- Game logic in src/games/, word lists and config in src/data/
- Always add comments explaining what each component does
- Wobbly/rotated effects use Tailwind arbitrary values or inline styles
- Keyframe animations defined in tailwind.config.js under extend.animation and extend.keyframes

## Current Status

### What's built and working
- **Homepage hero**: fully built — VIBE/NONSENSE title with mismatched sizes and -2deg tilt, SVG squiggly underline, 4 scattered annotation labels, bouncing arrow, background doodles and dot grid
- **4 cartoon character images** (brain, raccoon, alarm clock, pigeon) are placed as stickers in the hero corners — files are SVGs in `public/images/`, src paths in Hero.jsx use `.svg` extension. Display issue under investigation.
- **Game card grid**: built, reads from `src/data/games.js` config, sticker-style cards with rotations, FREE badge, flat comic shadows
- **Excuse Generator**: fully functional — 5 categories, 12 fragment pools each, category pill selector, sticky note result box, regenerate + copy buttons, rubber stamp session counter, slam animation on each new excuse
- **Chaos design overhaul**: complete — cream background with dot grid, slime green + hot pink + ink palette, Fredoka One headlines, all animations (wiggle, slam, shake, panel_entry, stamp), scattered SVG page doodles

### What's broken / in progress
- Character images not rendering in browser — files are confirmed SVG format with correct `.svg` extension and paths; root cause still under investigation

### Next steps
1. Fix character image display issue
2. Deploy to Vercel
