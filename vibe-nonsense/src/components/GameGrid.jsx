// GameGrid — reads from src/data/games.js and renders one sticker-card per game.
// Calls onPlay(gameId) when the Play button is pressed.
// Cards alternate rotation direction; white bg pops against cream page.

import games from '../data/games'

// Alternating rotations — overrides anything in games.js for visual consistency
const ROTATIONS = ['-2deg', '1.5deg', '-1.5deg', '2deg', '-1deg', '1deg', '2.5deg', '-2.5deg']

export default function GameGrid({ activeGame, onPlay }) {
  return (
    <section id="games" className="bg-cream px-6 pb-20 pt-4">

      {/* Section heading */}
      <div className="text-center mb-12">
        <h2
          className="font-fredoka text-ink"
          style={{ fontSize: 'clamp(2rem, 6vw, 3.5rem)' }}
        >
          🎮 pick your poison
        </h2>
        <p className="font-inter text-ink/50 text-sm mt-1 italic">
          (all games are free · all games are unhinged · no refunds)
        </p>
      </div>

      {/* Responsive card grid — looks good at 1, 4, or 8 cards */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10 justify-items-center">
        {games.map((game, index) => (
          <GameCard
            key={game.id}
            game={game}
            rotation={ROTATIONS[index % ROTATIONS.length]}
            isActive={activeGame === game.id}
            onPlay={() => onPlay(game.id)}
          />
        ))}
      </div>
    </section>
  )
}

// Sticker-style card — white bg, thick border, flat comic shadow, FREE badge, chunky play button
function GameCard({ game, rotation, isActive, onPlay }) {
  return (
    <div
      className="relative w-full max-w-[260px] bg-white border-[3px] border-ink rounded-2xl p-6 flex flex-col gap-3 select-none"
      style={{
        transform: `rotate(${rotation})`,
        boxShadow: '6px 6px 0px #1a0a00',
        transition: 'transform 0.15s ease, box-shadow 0.15s ease',
      }}
    >
      {/* FREE stamp badge — top right corner, pink, rotated */}
      <div
        className="absolute -top-3 -right-3 bg-pink border-[2px] border-ink text-white font-fredoka text-xs px-2 py-0.5 rounded-md z-10"
        style={{
          transform: 'rotate(8deg)',
          boxShadow: '2px 2px 0 #1a0a00',
          letterSpacing: '0.05em',
        }}
      >
        FREE
      </div>

      {/* Active glow ring */}
      {isActive && (
        <div
          className="absolute inset-0 rounded-2xl pointer-events-none"
          style={{ boxShadow: '0 0 0 3px #7FFF00, 0 0 0 6px rgba(127,255,0,0.25)' }}
        />
      )}

      {/* Emoji */}
      <span className="text-5xl leading-none">{game.emoji}</span>

      {/* Title */}
      <h3 className="font-fredoka text-ink text-2xl leading-tight">{game.title}</h3>

      {/* Description */}
      <p className="font-inter text-ink/65 text-sm leading-snug flex-1">{game.description}</p>

      {/* Play button — green bg, black text, thick border, hover jiggles */}
      <button
        onClick={onPlay}
        className={[
          'mt-2 w-full py-3 rounded-xl font-fredoka text-xl text-ink',
          'border-[3px] border-ink transition-all duration-100 active:translate-y-px',
          'hover:animate-wiggle_once',
          isActive ? 'bg-ink text-slime' : 'bg-slime hover:brightness-110',
        ].join(' ')}
        style={{ boxShadow: isActive ? 'none' : '3px 3px 0 #1a0a00' }}
      >
        {isActive ? '■ close' : '▶ play'}
      </button>
    </div>
  )
}
