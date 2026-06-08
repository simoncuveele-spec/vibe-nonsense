// App — root layout: Hero → GameGrid → active game panel → Footer.
// Active game panel animates in with panel_entry when first shown.

import { useState } from 'react'
import Hero from './components/Hero'
import GameGrid from './components/GameGrid'
import ExcuseGenerator from './games/ExcuseGenerator'
import ShittyBird from './games/ShittyBird'
import games from './data/games'

// Map component name strings from games.js config to actual React components.
// Add new entries here when adding new games.
const GAME_COMPONENTS = {
  ExcuseGenerator,
  ShittyBird,
}

export default function App() {
  const [activeGame, setActiveGame] = useState(null)

  const handlePlay = (gameId) => {
    const next = activeGame === gameId ? null : gameId
    setActiveGame(next)
    if (next) {
      setTimeout(() => {
        document.getElementById('active-game')?.scrollIntoView({ behavior: 'smooth' })
      }, 80)
    }
  }

  const activeEntry = activeGame ? games.find((g) => g.id === activeGame) : null
  const ActiveComponent = activeEntry ? GAME_COMPONENTS[activeEntry.component] : null

  return (
    <div className="min-h-screen bg-cream font-inter">
      <Hero />
      <GameGrid activeGame={activeGame} onPlay={handlePlay} />

      {/* Active game panel — panel_entry animation on mount */}
      {ActiveComponent && (
        <div id="active-game" className="animate-panel_entry">
          <ActiveComponent />
        </div>
      )}

      <Footer />

      {/* Page-level decorative SVG doodles — absolutely positioned, non-interactive */}
      <PageDoodles />
    </div>
  )
}

function Footer() {
  return (
    <footer className="bg-cream border-t-4 border-ink py-6 px-6 text-center">
      <p className="font-inter text-ink/40 text-xs">
        © {new Date().getFullYear()} Vibe Nonsense — built with chaos, deployed with regret.{' '}
        <span className="text-pink">no cookies</span> ·{' '}
        <span className="text-slime">no refunds</span> ·{' '}
        <span className="text-ink/30">no chill.</span>
      </p>
    </footer>
  )
}

// Decorative SVG doodles scattered around the page at fixed positions
function PageDoodles() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden="true">
      {/* Starburst — mid left edge */}
      <svg
        className="absolute opacity-[0.06]"
        style={{ top: '55%', left: '-20px' }}
        width="90"
        height="90"
        viewBox="0 0 90 90"
      >
        {[0, 22.5, 45, 67.5, 90, 112.5, 135, 157.5].map((deg) => (
          <line
            key={deg}
            x1="45" y1="45"
            x2={45 + 38 * Math.cos((deg * Math.PI) / 180)}
            y2={45 + 38 * Math.sin((deg * Math.PI) / 180)}
            stroke="#1a0a00"
            strokeWidth="3"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* Wobbly circle — right edge mid-low */}
      <svg
        className="absolute opacity-[0.07]"
        style={{ top: '70%', right: '-10px' }}
        width="100"
        height="100"
        viewBox="0 0 100 100"
      >
        <path
          d="M50,8 C68,5 90,18 93,38 C96,58 85,85 65,90 C45,95 15,84 9,64 C3,44 14,11 50,8 Z"
          fill="none"
          stroke="#FF2D78"
          strokeWidth="3.5"
        />
      </svg>

      {/* Zigzag — bottom left */}
      <svg
        className="absolute opacity-[0.07]"
        style={{ bottom: '8%', left: '2%' }}
        width="50"
        height="120"
        viewBox="0 0 50 120"
      >
        <polyline
          points="25,0 45,20 5,40 45,60 5,80 45,100 25,120"
          fill="none"
          stroke="#7FFF00"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  )
}
