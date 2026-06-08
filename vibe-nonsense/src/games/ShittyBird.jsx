// ShittyBird — Flappy Bird clone with toilet humor theme.
// Canvas-based game loop using requestAnimationFrame.
// All mutable game state lives as local variables inside the single useEffect
// closure — no stale-ref bugs, no unnecessary re-renders inside the loop.
// flapFnRef exposes the flap action to JSX pointer/key handlers.

import { useRef, useEffect } from 'react'

// ── Game constants ────────────────────────────────────────────────────────────
const CANVAS_HEIGHT  = 500
const BIRD_X         = 80     // Bird stays fixed on the x-axis
const BIRD_RADIUS    = 15     // Hitbox circle — smaller than visual (forgiveness)
const GRAVITY        = 0.5   // px added to vertical velocity per frame
const FLAP_VY        = -8    // Upward velocity on every flap
const PIPE_WIDTH     = 60
const PIPE_BASE_GAP  = 160   // Vertical gap between top and bottom pipe
const PIPE_MIN_GAP   = 120   // Gap shrinks with difficulty, floors here
const SPEED_BASE     = 2.5   // px per frame pipe scroll speed
const SPEED_MAX      = 5
const SPAWN_FRAMES   = 90    // Frames between pipe pair spawns
const GROUND_H       = 60

const STATE = { WAITING: 0, PLAYING: 1, DEAD: 2 }

// ── Drawing helpers (pure functions, no React) ────────────────────────────────

// Poop emoji bird drawn entirely from canvas arcs/ellipses — no images
function drawBird(ctx, x, y, rotation) {
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rotation)

  // Soft drop shadow underneath
  ctx.fillStyle = 'rgba(0,0,0,0.18)'
  ctx.beginPath()
  ctx.ellipse(3, 24, 15, 5, 0, 0, Math.PI * 2)
  ctx.fill()

  // Base — widest, darkest brown mound
  ctx.fillStyle = '#5C2E0A'
  ctx.beginPath()
  ctx.ellipse(0, 13, 19, 16, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#8B4513'
  ctx.beginPath()
  ctx.ellipse(-1, 9, 17, 15, 0, 0, Math.PI * 2)
  ctx.fill()

  // Middle swirl layer
  ctx.fillStyle = '#A0522D'
  ctx.beginPath()
  ctx.ellipse(1, -1, 13, 13, 0, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#8B4513'
  ctx.beginPath()
  ctx.ellipse(0, -2, 11, 11, 0, 0, Math.PI * 2)
  ctx.fill()

  // Upper swirl layer (offset slightly right for the classic poop curl)
  ctx.fillStyle = '#A0522D'
  ctx.beginPath()
  ctx.ellipse(2, -12, 8, 9, 0.25, 0, Math.PI * 2)
  ctx.fill()

  ctx.fillStyle = '#8B4513'
  ctx.beginPath()
  ctx.ellipse(1, -13, 7, 8, 0.25, 0, Math.PI * 2)
  ctx.fill()

  // Tip
  ctx.fillStyle = '#A0522D'
  ctx.beginPath()
  ctx.arc(3, -20, 4.5, 0, Math.PI * 2)
  ctx.fill()

  // Tiny tip-top
  ctx.fillStyle = '#8B4513'
  ctx.beginPath()
  ctx.arc(4, -23, 2.5, 0, Math.PI * 2)
  ctx.fill()

  // Eye whites
  ctx.fillStyle = 'white'
  ctx.beginPath()
  ctx.ellipse(-6, 2, 5, 6.5, -0.15, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.ellipse(6, 2, 5, 6.5, 0.15, 0, Math.PI * 2)
  ctx.fill()

  // Pupils
  ctx.fillStyle = '#1a0a00'
  ctx.beginPath()
  ctx.arc(-5.5, 3.5, 2.8, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(6.5, 3.5, 2.8, 0, Math.PI * 2)
  ctx.fill()

  // Shine dots
  ctx.fillStyle = 'white'
  ctx.beginPath()
  ctx.arc(-4, 1.5, 1.1, 0, Math.PI * 2)
  ctx.fill()
  ctx.beginPath()
  ctx.arc(7.5, 1.5, 1.1, 0, Math.PI * 2)
  ctx.fill()

  ctx.restore()
}

// Brown rounded-rect pipes — top hangs from ceiling, bottom rises from ground
function drawPipe(ctx, x, topHeight, bottomY, canvasH) {
  const groundY = canvasH - GROUND_H
  const capW = PIPE_WIDTH + 10
  const capH = 18
  const capX = x - 5

  // ── Top pipe ──
  if (topHeight > 0) {
    const bodyH = Math.max(topHeight - capH, 0)

    ctx.fillStyle = '#8B4513'
    ctx.beginPath()
    ctx.roundRect(x, 0, PIPE_WIDTH, bodyH, [0, 0, 4, 4])
    ctx.fill()

    // Wider cap at the bottom edge of the top pipe
    ctx.fillStyle = '#6B3410'
    ctx.beginPath()
    ctx.roundRect(capX, topHeight - capH, capW, capH, [0, 0, 8, 8])
    ctx.fill()

    // Outline
    ctx.strokeStyle = '#3D1F00'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, 0, PIPE_WIDTH, topHeight, [0, 0, 8, 8])
    ctx.stroke()
    ctx.beginPath()
    ctx.roundRect(capX, topHeight - capH, capW, capH, [0, 0, 8, 8])
    ctx.stroke()

    // Subtle warm highlight stripe
    ctx.fillStyle = 'rgba(255, 200, 120, 0.13)'
    ctx.beginPath()
    ctx.roundRect(x + 9, 2, 10, Math.max(bodyH - 4, 0), 4)
    ctx.fill()
  }

  // ── Bottom pipe ──
  const bottomH = groundY - bottomY
  if (bottomH > 0) {
    const bodyH = Math.max(bottomH - capH, 0)

    ctx.fillStyle = '#8B4513'
    ctx.beginPath()
    ctx.roundRect(x, bottomY + capH, PIPE_WIDTH, bodyH, [4, 4, 0, 0])
    ctx.fill()

    // Wider cap at the top edge of the bottom pipe
    ctx.fillStyle = '#6B3410'
    ctx.beginPath()
    ctx.roundRect(capX, bottomY, capW, capH, [8, 8, 0, 0])
    ctx.fill()

    // Outline
    ctx.strokeStyle = '#3D1F00'
    ctx.lineWidth = 2
    ctx.beginPath()
    ctx.roundRect(x, bottomY, PIPE_WIDTH, bottomH, [8, 8, 0, 0])
    ctx.stroke()
    ctx.beginPath()
    ctx.roundRect(capX, bottomY, capW, capH, [8, 8, 0, 0])
    ctx.stroke()

    // Highlight stripe
    ctx.fillStyle = 'rgba(255, 200, 120, 0.13)'
    ctx.beginPath()
    ctx.roundRect(x + 9, bottomY + capH + 2, 10, Math.max(bodyH - 4, 0), 4)
    ctx.fill()
  }
}

// Fluffy white cloud
function drawCloud(ctx, x, y) {
  ctx.fillStyle = 'rgba(255,255,255,0.88)'
  ctx.beginPath()
  ctx.arc(x,      y,      18, 0, Math.PI * 2)
  ctx.arc(x + 22, y - 9,  22, 0, Math.PI * 2)
  ctx.arc(x + 46, y,      17, 0, Math.PI * 2)
  ctx.arc(x + 18, y + 7,  16, 0, Math.PI * 2)
  ctx.fill()
}

// Brown scrolling ground strip
function drawGround(ctx, offset, W, H) {
  const groundY = H - GROUND_H

  ctx.fillStyle = '#8B6914'
  ctx.fillRect(0, groundY, W, GROUND_H)

  // Dark top edge
  ctx.fillStyle = '#5C4500'
  ctx.fillRect(0, groundY, W, 5)

  // Scrolling diagonal hash marks for texture
  ctx.strokeStyle = 'rgba(0,0,0,0.11)'
  ctx.lineWidth = 1.5
  const spacing = 28
  const start = -(offset % spacing)
  for (let gx = start - spacing; gx < W + spacing; gx += spacing) {
    ctx.beginPath()
    ctx.moveTo(gx,      groundY + 6)
    ctx.lineTo(gx + 18, H - 6)
    ctx.stroke()
  }
}

// Text with black outline — used for all canvas UI text
function outlineText(ctx, text, x, y, font, fill, outlineW = 0, outlineColor = '#1a0a00') {
  ctx.save()
  ctx.font = font
  ctx.textAlign = 'center'
  ctx.textBaseline = 'middle'
  ctx.lineJoin = 'round'
  if (outlineW > 0) {
    ctx.strokeStyle = outlineColor
    ctx.lineWidth = outlineW
    ctx.strokeText(text, x, y)
  }
  ctx.fillStyle = fill
  ctx.fillText(text, x, y)
  ctx.restore()
}

// ── Component ─────────────────────────────────────────────────────────────────
export default function ShittyBird() {
  const canvasRef    = useRef(null)
  const containerRef = useRef(null)
  // flapFnRef bridges JSX event handlers → the in-effect flap closure
  const flapFnRef    = useRef(() => {})

  useEffect(() => {
    const canvas    = canvasRef.current
    const container = containerRef.current
    if (!canvas || !container) return

    // ── Persistent best score ─────────────────────────────────────────────
    let best = parseInt(localStorage.getItem('shitty-bird-best') || '0', 10)

    // ── All game state as local vars (no stale-closure risk in the loop) ──
    let state       = STATE.WAITING
    let rafId       = null

    // Bird
    let birdY       = CANVAS_HEIGHT / 2 - 20
    let birdVY      = 0
    let birdRot     = 0

    // World
    let pipes       = []
    let clouds      = []
    let frame       = 0
    let score       = 0
    let pipesPassed = 0
    let speed       = SPEED_BASE
    let gap         = PIPE_BASE_GAP
    let groundOff   = 0
    let flashTimer  = 0   // Frames remaining for the brown death flash
    let floatTimer  = 0   // Accumulator for the waiting-state bob sine

    // ── Helpers ───────────────────────────────────────────────────────────

    function initClouds() {
      const W = canvas.width
      clouds = [
        { x: W * 0.10, y: 65,  spd: 0.30 },
        { x: W * 0.45, y: 40,  spd: 0.20 },
        { x: W * 0.75, y: 95,  spd: 0.35 },
        { x: W * 1.05, y: 125, spd: 0.25 },
      ]
    }

    function spawnPipe() {
      const groundY   = CANVAS_HEIGHT - GROUND_H
      const minCenter = groundY * 0.20
      const maxCenter = groundY * 0.80
      const center    = minCenter + Math.random() * (maxCenter - minCenter)
      pipes.push({
        x:         canvas.width + 10,
        topHeight: center - gap / 2,
        bottomY:   center + gap / 2,
        passed:    false,
      })
    }

    function resetGame() {
      birdY       = CANVAS_HEIGHT / 2 - 20
      birdVY      = 0
      birdRot     = 0
      pipes       = []
      frame       = 0
      score       = 0
      pipesPassed = 0
      speed       = SPEED_BASE
      gap         = PIPE_BASE_GAP
      groundOff   = 0
      flashTimer  = 0
      floatTimer  = 0
      initClouds()
    }

    function killBird() {
      if (state === STATE.DEAD) return // guard against double-kill in same frame
      state      = STATE.DEAD
      flashTimer = 12 // 12 frames ≈ 200 ms at 60 fps
      if (score > best) {
        best = score
        localStorage.setItem('shitty-bird-best', String(best))
      }
    }

    // ── Flap — the single player action ───────────────────────────────────
    function flap() {
      if (state === STATE.DEAD) {
        // Tap on death screen → full restart with an immediate flap
        resetGame()
        state  = STATE.PLAYING
        birdVY = FLAP_VY
        return
      }
      if (state === STATE.WAITING) {
        state = STATE.PLAYING
      }
      birdVY = FLAP_VY
    }
    flapFnRef.current = flap // expose to JSX

    // ── Draw ──────────────────────────────────────────────────────────────
    function draw() {
      const ctx = canvas.getContext('2d')
      const W   = canvas.width
      const H   = CANVAS_HEIGHT

      // Sky
      ctx.fillStyle = '#87CEEB'
      ctx.fillRect(0, 0, W, H)

      // Clouds
      clouds.forEach((c) => drawCloud(ctx, c.x, c.y))

      // Pipes
      pipes.forEach((p) => drawPipe(ctx, p.x, p.topHeight, p.bottomY, H))

      // Ground
      drawGround(ctx, groundOff, W, H)

      // Bird
      drawBird(ctx, BIRD_X, birdY, birdRot)

      // ── Score counter (shown while playing and on death) ──────────────
      if (state === STATE.PLAYING || state === STATE.DEAD) {
        outlineText(ctx, String(score), W / 2, 38,
          'bold 36px "Fredoka One", cursive', 'white', 4)
        outlineText(ctx, `best: ${best}`, W / 2, 68,
          'bold 16px "Fredoka One", cursive', 'rgba(255,255,255,0.85)', 3)
      }

      // ── WAITING overlay ───────────────────────────────────────────────
      if (state === STATE.WAITING) {
        ctx.fillStyle = 'rgba(0,0,0,0.28)'
        ctx.fillRect(0, 0, W, H)
        outlineText(ctx, '💩 SHITTY BIRD', W / 2, H / 2 - 52,
          'bold 38px "Fredoka One", cursive', 'white', 4)
        outlineText(ctx, 'tap to flap, try not to die', W / 2, H / 2 + 6,
          'bold 20px "Fredoka One", cursive', '#7FFF00', 3)
      }

      // ── DEAD overlay (shown after the flash fades) ────────────────────
      if (state === STATE.DEAD && flashTimer <= 0) {
        // Dim background
        ctx.fillStyle = 'rgba(100, 45, 5, 0.62)'
        ctx.fillRect(0, 0, W, H)

        // Death panel
        const panelW = Math.min(300, W - 60)
        const panelH = 240
        const panelX = (W - panelW) / 2
        const panelY = H / 2 - panelH / 2

        // Panel drop shadow
        ctx.fillStyle = '#1a0a00'
        ctx.beginPath()
        ctx.roundRect(panelX + 5, panelY + 5, panelW, panelH, 14)
        ctx.fill()

        // Panel background
        ctx.fillStyle = '#F5F0E8'
        ctx.strokeStyle = '#1a0a00'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.roundRect(panelX, panelY, panelW, panelH, 14)
        ctx.fill()
        ctx.stroke()

        // Big poop emoji
        ctx.font = '54px serif'
        ctx.textAlign = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillText('💩', W / 2, panelY + 52)

        // Death message
        outlineText(ctx, 'you absolute turd.', W / 2, panelY + 104,
          'bold 22px "Fredoka One", cursive', '#1a0a00')

        // Score lines
        outlineText(ctx, `score: ${score}`, W / 2, panelY + 132,
          'bold 19px "Fredoka One", cursive', '#FF2D78', 2)
        outlineText(ctx, `best: ${best}`, W / 2, panelY + 156,
          '15px "Fredoka One", cursive', '#1a0a00')

        // Try-again button
        const btnW = Math.min(210, panelW - 40)
        const btnH = 40
        const btnX = (W - btnW) / 2
        const btnY = panelY + panelH - btnH - 14

        // Button shadow
        ctx.fillStyle = '#1a0a00'
        ctx.beginPath()
        ctx.roundRect(btnX + 4, btnY + 4, btnW, btnH, 8)
        ctx.fill()

        // Button body
        ctx.fillStyle = '#7FFF00'
        ctx.strokeStyle = '#1a0a00'
        ctx.lineWidth = 3
        ctx.beginPath()
        ctx.roundRect(btnX, btnY, btnW, btnH, 8)
        ctx.fill()
        ctx.stroke()

        // Button label
        outlineText(ctx, "try again (you won't)", W / 2, btnY + btnH / 2,
          'bold 14px "Fredoka One", cursive', '#1a0a00')
      }

      // ── Brown death flash (fades out over ~12 frames) ─────────────────
      if (flashTimer > 0) {
        ctx.fillStyle = `rgba(120, 50, 10, ${(flashTimer / 12) * 0.88})`
        ctx.fillRect(0, 0, W, H)
      }
    }

    // ── Main game loop ────────────────────────────────────────────────────
    function loop() {
      const groundY = CANVAS_HEIGHT - GROUND_H

      if (state === STATE.PLAYING) {
        frame++

        // ── Bird physics ────────────────────────────────────────────────
        birdVY  += GRAVITY
        birdY   += birdVY

        // Rotation: nose up when flapping, droops to 90° when falling.
        // Smooth lerp gives a slight lag that looks natural.
        const targetRot = Math.min((birdVY / 10) * (Math.PI / 2), Math.PI / 2)
        birdRot += (targetRot - birdRot) * 0.25

        // ── World scroll ────────────────────────────────────────────────
        groundOff = (groundOff + speed) % 28

        clouds.forEach((c) => {
          c.x -= c.spd
          if (c.x < -100) {
            c.x = canvas.width + 50
            c.y = 30 + Math.random() * 130
          }
        })

        // ── Spawn pipes ─────────────────────────────────────────────────
        if (frame % SPAWN_FRAMES === 0) spawnPipe()

        // ── Move pipes + score + collision ──────────────────────────────
        for (let i = pipes.length - 1; i >= 0; i--) {
          const pipe = pipes[i]
          pipe.x -= speed

          // Score: bird center passes pipe midpoint
          if (!pipe.passed && pipe.x + PIPE_WIDTH / 2 < BIRD_X) {
            pipe.passed = true
            score++
            pipesPassed++

            // Difficulty: speed up every 5 pipes cleared
            if (pipesPassed % 5 === 0) {
              speed = Math.min(speed + 0.2, SPEED_MAX)
            }
            // Difficulty: shrink gap every 10 pipes cleared
            if (pipesPassed % 10 === 0) {
              gap = Math.max(gap - 5, PIPE_MIN_GAP)
            }
          }

          // Remove pipes that have scrolled fully off-screen
          if (pipe.x + PIPE_WIDTH < 0) {
            pipes.splice(i, 1)
            continue
          }

          // Circle vs axis-aligned rect collision
          const inPipeX = BIRD_X + BIRD_RADIUS > pipe.x &&
                          BIRD_X - BIRD_RADIUS < pipe.x + PIPE_WIDTH
          if (inPipeX) {
            if (birdY - BIRD_RADIUS < pipe.topHeight ||
                birdY + BIRD_RADIUS > pipe.bottomY) {
              killBird()
              break
            }
          }
        }

        // Ground and ceiling death (guard in case pipe collision already fired)
        if (state === STATE.PLAYING) {
          if (birdY + BIRD_RADIUS > groundY || birdY - BIRD_RADIUS < 0) {
            killBird()
          }
        }

      } else if (state === STATE.WAITING) {
        // ── Gentle idle float ────────────────────────────────────────────
        floatTimer += 0.04
        birdY   = CANVAS_HEIGHT / 2 - 20 + Math.sin(floatTimer) * 8
        birdRot = Math.sin(floatTimer * 0.7) * 0.15
        clouds.forEach((c) => {
          c.x -= c.spd
          if (c.x < -100) c.x = canvas.width + 50
        })

      } else if (state === STATE.DEAD) {
        // ── Tick down the flash, slowly drift ground ─────────────────────
        if (flashTimer > 0) flashTimer--
        groundOff = (groundOff + 0.6) % 28
      }

      draw()
      rafId = requestAnimationFrame(loop)
    }

    // ── Responsive canvas sizing ──────────────────────────────────────────
    function resize() {
      canvas.width  = container.clientWidth
      canvas.height = CANVAS_HEIGHT
      initClouds()
    }

    const ro = new ResizeObserver(resize)
    ro.observe(container)
    resize()

    // ── Start ─────────────────────────────────────────────────────────────
    resetGame()
    rafId = requestAnimationFrame(loop)

    // ── Keyboard input ────────────────────────────────────────────────────
    function handleKey(e) {
      if (e.code === 'Space' || e.key === ' ') {
        e.preventDefault()
        flap()
      }
    }
    window.addEventListener('keydown', handleKey)

    // ── Cleanup on unmount ────────────────────────────────────────────────
    return () => {
      if (rafId) cancelAnimationFrame(rafId)
      ro.disconnect()
      window.removeEventListener('keydown', handleKey)
    }
  }, []) // Single mount — entire game loop lives inside this closure

  return (
    <section className="bg-cream border-t-4 border-ink px-4 sm:px-6 py-14">
      <div className="max-w-2xl mx-auto flex flex-col gap-6">

        {/* Header */}
        <div className="text-center">
          <h2
            className="font-fredoka text-ink"
            style={{ fontSize: 'clamp(2rem, 7vw, 3rem)' }}
          >
            💩 Shitty Bird
          </h2>
          <p className="font-inter text-ink/55 text-sm mt-1 italic">
            a game for people with low standards and even lower expectations.
          </p>
        </div>

        {/* Canvas wrapper — containerRef drives responsive width */}
        <div ref={containerRef} className="w-full" style={{ lineHeight: 0 }}>
          <canvas
            ref={canvasRef}
            height={CANVAS_HEIGHT}
            className="w-full cursor-pointer select-none touch-none"
            style={{
              border:    '3px solid #1a0a00',
              boxShadow: '6px 6px 0px #1a0a00',
              display:   'block',
            }}
            onPointerDown={(e) => {
              e.preventDefault()
              flapFnRef.current()
            }}
          />
        </div>

        {/* Caption */}
        <p
          className="font-inter text-ink/40 text-xs text-center italic"
          style={{ marginTop: '-4px' }}
        >
          yes this is a real game. no we are not sorry.
        </p>

      </div>
    </section>
  )
}
