// ExcuseGenerator — category selector → random [opener + middle + closer].
// Sticky note result box, rubber stamp session counter, chunky pill category buttons.

import { useState, useCallback } from 'react'
import excuseData from '../data/excuses'

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)]
}

function buildExcuse(category) {
  const pool = excuseData[category]
  return `${pick(pool.openers)} ${pick(pool.middles)}, ${pick(pool.closers)}.`
}

export default function ExcuseGenerator() {
  const categories = Object.keys(excuseData)
  const [activeCategory, setActiveCategory] = useState(categories[0])
  const [excuse, setExcuse] = useState(() => buildExcuse(categories[0]))
  const [count, setCount] = useState(1)
  const [copied, setCopied] = useState(false)
  // Changing animKey forces the result div to remount, re-triggering slam animation
  const [animKey, setAnimKey] = useState(0)

  const generate = useCallback((cat) => {
    const target = cat ?? activeCategory
    setExcuse(buildExcuse(target))
    setCount((c) => c + 1)
    setAnimKey((k) => k + 1)
    setCopied(false)
  }, [activeCategory])

  const handleCategory = (cat) => {
    setActiveCategory(cat)
    setExcuse(buildExcuse(cat))
    setCount((c) => c + 1)
    setAnimKey((k) => k + 1)
    setCopied(false)
  }

  const handleCopy = () => {
    navigator.clipboard.writeText(excuse).then(() => {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    })
  }

  return (
    <section className="bg-cream border-t-4 border-ink px-4 sm:px-6 py-14">
      <div className="max-w-2xl mx-auto flex flex-col gap-8">

        {/* Header */}
        <div className="text-center">
          <h2
            className="font-fredoka text-ink"
            style={{ fontSize: 'clamp(2rem, 7vw, 3rem)' }}
          >
            🧠 Excuse Generator
          </h2>
          <p className="font-inter text-ink/55 text-sm mt-1 italic">
            professionally crafted. zero percent believable.
          </p>
        </div>

        {/* Category pills — chunky, thick border, green = active */}
        <div className="flex flex-wrap gap-3 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => handleCategory(cat)}
              className={[
                'font-inter font-bold text-sm px-4 py-2 rounded-full border-[2px] border-ink',
                'transition-all duration-100 active:scale-95 cursor-pointer',
                activeCategory === cat
                  ? 'bg-slime text-ink shadow-[3px_3px_0_#1a0a00]'
                  : 'bg-white text-ink hover:bg-pink hover:text-white shadow-[2px_2px_0_#1a0a00]',
              ].join(' ')}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result — sticky note style, slams in on each new excuse */}
        <div
          key={animKey}
          className="animate-slam relative border-[3px] border-ink rounded-2xl p-7"
          style={{
            backgroundColor: '#FFFACD',
            boxShadow: '6px 6px 0 #1a0a00',
          }}
        >
          {/* Sticky note tape strip at top */}
          <div
            className="absolute -top-4 left-1/2 -translate-x-1/2 w-16 h-7 bg-slime/60 border-[2px] border-ink/30 rounded-sm"
            style={{ transform: 'translate(-50%, 0) rotate(-1deg)' }}
          />

          {/* Big quote mark */}
          <span
            className="absolute top-1 left-3 font-fredoka text-ink/15 select-none pointer-events-none"
            style={{ fontSize: '6rem', lineHeight: 1 }}
          >
            "
          </span>

          <p
            className="font-inter text-ink font-semibold leading-relaxed relative z-10 pt-2"
            style={{ fontSize: 'clamp(1rem, 2.5vw, 1.15rem)' }}
          >
            {excuse}
          </p>
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => generate()}
            className="font-fredoka text-xl bg-slime text-ink border-[3px] border-ink rounded-xl px-8 py-3 hover:animate-wiggle_once active:translate-y-px transition-transform cursor-pointer"
            style={{ boxShadow: '4px 4px 0 #1a0a00' }}
          >
            🎲 regenerate
          </button>

          <button
            onClick={handleCopy}
            className={[
              'font-fredoka text-xl border-[3px] border-ink rounded-xl px-8 py-3 transition-all active:translate-y-px cursor-pointer',
              copied
                ? 'bg-slime text-ink animate-shake'
                : 'bg-pink text-white hover:brightness-110',
            ].join(' ')}
            style={{ boxShadow: copied ? 'none' : '4px 4px 0 #1a0a00' }}
          >
            {copied ? '✓ copied!' : '📋 copy'}
          </button>
        </div>

        {/* Session counter — rubber stamp style: red, slight rotation, bold */}
        <div className="flex justify-center">
          <div
            className="animate-stamp font-fredoka text-center px-5 py-2 border-[3px] border-[#cc0000] rounded-lg"
            style={{
              color: '#cc0000',
              transform: 'rotate(-4deg)',
              opacity: 0.85,
              letterSpacing: '0.03em',
              boxShadow: 'inset 0 0 0 1px rgba(200,0,0,0.15)',
              fontSize: 'clamp(0.85rem, 2vw, 1rem)',
            }}
          >
            {count} {count === 1 ? 'excuse' : 'excuses'} generated · 0 believed
          </div>
        </div>

      </div>
    </section>
  )
}
