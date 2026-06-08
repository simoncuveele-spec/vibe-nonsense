// Master config for all Vibe Nonsense mini-games.
// To add a new game: append one object to this array. That's it.
// Fields: id, emoji, title, description, component (string name), rotation (CSS transform)

const games = [
  {
    id: 'excuse-generator',
    emoji: '🧠',
    title: 'Excuse Generator',
    description: 'Generate a legally-questionable alibi for any life failure.',
    component: 'ExcuseGenerator',
    rotation: '-2deg',
  },

  {
    id: 'shitty-bird',
    emoji: '💩',
    title: 'Shitty Bird',
    description: 'A piece of shit. Flying. Avoiding other shit. That\'s it.',
    component: 'ShittyBird',
    rotation: '2deg',
  },

  // ── Add future games below this line ──────────────────────────────────────
  // {
  //   id: 'vibe-check',
  //   emoji: '✨',
  //   title: 'Vibe Check',
  //   description: 'Find out what your vibe actually is. Spoiler: bad.',
  //   component: 'VibeCheck',
  //   rotation: '1.5deg',
  // },
]

export default games
