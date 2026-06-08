// Hero — full-viewport opening section.
// VIBE in slime green + NONSENSE in ink, mismatched sizes, -2deg tilt.
// SVG squiggly underline, 4 scattered annotation labels, big bouncing arrow.
// 4 cartoon character stickers in corners with their own annotation labels.

export default function Hero() {
  return (
    <section className="min-h-screen bg-cream flex flex-col items-center justify-center px-6 py-16 relative overflow-hidden">

      {/* Decorative background doodles */}
      <BackgroundDoodles />

      {/* ── Cartoon character stickers ────────────────────────────────────── */}

      {/* Brain — bottom-left, 140px desktop / 80px mobile, rotate 12deg */}
      <CharacterSticker
        src="/images/brain-character.svg"
        alt="brain character"
        imgClassName="w-20 md:w-[140px]"
        rotation="12deg"
        position={{ bottom: '6%', left: '3%' }}
        label="your excuse writer"
        labelStyle={{ bottom: '105%', left: '10%', transform: 'rotate(-6deg)' }}
      />

      {/* Raccoon — top-right, 120px desktop / 80px mobile, rotate -8deg */}
      <CharacterSticker
        src="/images/raccoon-character.svg"
        alt="raccoon character"
        imgClassName="w-20 md:w-[120px]"
        rotation="-8deg"
        position={{ top: '5%', right: '2%' }}
        label="not involved"
        labelStyle={{ top: '105%', right: '5%', transform: 'rotate(7deg)' }}
      />

      {/* Alarm clock — bottom-right, 110px, hidden on mobile */}
      <CharacterSticker
        src="/images/alarm-clock-character.svg"
        alt="alarm clock character"
        imgClassName="hidden md:block md:w-[110px]"
        rotation="15deg"
        position={{ bottom: '10%', right: '3%' }}
        label="also a liar"
        labelStyle={{ bottom: '105%', left: '0', transform: 'rotate(-5deg)' }}
      />

      {/* Pigeon — top-left, 100px, hidden on mobile */}
      <CharacterSticker
        src="/images/pigeon-character.svg"
        alt="pigeon character"
        imgClassName="hidden md:block md:w-[100px]"
        rotation="-12deg"
        position={{ top: '5%', left: '2%' }}
        label="the real villain"
        labelStyle={{ top: '105%', left: '5%', transform: 'rotate(5deg)' }}
      />

      {/* ── Page annotation labels ─────────────────────────────────────────── */}

      {/* Scattered annotation labels — absolutely positioned, each rotated differently */}
      <Annotation
        text="← probably broken"
        style={{ top: '18%', left: '4%', transform: 'rotate(-8deg)' }}
      />
      <Annotation
        text="not liable →"
        style={{ top: '22%', right: '5%', transform: 'rotate(12deg)' }}
      />
      <Annotation
        text="made at 3am ↓"
        style={{ bottom: '28%', left: '6%', transform: 'rotate(-15deg)' }}
      />
      <Annotation
        text="you've been warned ↑"
        style={{ bottom: '22%', right: '4%', transform: 'rotate(7deg)' }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center">

        {/* Eyebrow label */}
        <p className="font-inter text-ink/50 text-xs uppercase tracking-[0.35em] mb-6 font-semibold">
          ✦ the internet's worst website ✦
        </p>

        {/* Title block — whole thing tilted -2deg */}
        <div style={{ transform: 'rotate(-2deg)', display: 'inline-block' }}>

          {/* VIBE — large, slime green */}
          <div
            className="font-fredoka text-slime leading-none select-none block"
            style={{
              fontSize: 'clamp(5rem, 20vw, 13rem)',
              textShadow: '4px 4px 0 #1a0a00',
            }}
          >
            VIBE
          </div>

          {/* NONSENSE — slightly smaller, ink color, with SVG squiggly underline */}
          <div className="relative inline-block">
            <div
              className="font-fredoka text-ink leading-none select-none block"
              style={{
                fontSize: 'clamp(3rem, 12vw, 8rem)',
                textShadow: '3px 3px 0 rgba(127,255,0,0.4)',
              }}
            >
              NONSENSE
            </div>

            {/* SVG squiggly underline — hand-drawn wavy path */}
            <svg
              className="absolute -bottom-3 left-0 w-full overflow-visible"
              height="18"
              viewBox="0 0 300 18"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M0,9 C15,2 30,16 45,9 C60,2 75,16 90,9 C105,2 120,16 135,9 C150,2 165,16 180,9 C195,2 210,16 225,9 C240,2 255,16 270,9 C285,2 300,16 300,9"
                fill="none"
                stroke="#7FFF00"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Tagline — italic Fredoka One, bigger, more unhinged */}
        <p
          className="font-fredoka text-ink/80 mt-10 max-w-xl mx-auto italic"
          style={{ fontSize: 'clamp(1.3rem, 3.5vw, 1.8rem)' }}
        >
          mini-games for people who have already given up.
        </p>

        {/* Big bouncing down arrow — three stacked chevrons */}
        <div className="mt-12 flex flex-col items-center animate-arrow_bob">
          <svg
            width="48"
            height="56"
            viewBox="0 0 48 56"
            fill="none"
            aria-hidden="true"
          >
            <polyline
              points="6,6 24,22 42,6"
              stroke="#1a0a00"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
            <polyline
              points="6,22 24,38 42,22"
              stroke="#1a0a00"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.5"
            />
            <polyline
              points="6,38 24,54 42,38"
              stroke="#1a0a00"
              strokeWidth="5"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
              opacity="0.2"
            />
          </svg>
        </div>

      </div>
    </section>
  )
}

// Cartoon character sticker — absolutely positioned image with drop-shadow and
// a small handwritten-style annotation label. Wiggles on hover.
// imgClassName controls responsive visibility and width (pass Tailwind w-* classes).
// labelStyle positions the annotation relative to the character container.
function CharacterSticker({ src, alt, imgClassName, rotation, position, label, labelStyle }) {
  return (
    <div className="absolute z-[5]" style={position}>
      {/* Rotation wrapper — keeps the label positioned against the unrotated box */}
      <div style={{ transform: `rotate(${rotation})`, display: 'inline-block' }}>
        <img
          src={src}
          alt={alt}
          className={`hover:animate-wiggle ${imgClassName}`}
          style={{
            filter: 'drop-shadow(3px 5px 10px rgba(26,10,0,0.28))',
            userSelect: 'none',
            display: imgClassName.includes('hidden') ? undefined : 'block',
          }}
          draggable={false}
        />
      </div>
      {/* Annotation label — only shown md+ since small characters are hidden mobile */}
      <div
        className="absolute font-inter text-pink font-bold hidden md:block pointer-events-none select-none"
        style={{
          fontSize: '0.62rem',
          whiteSpace: 'nowrap',
          letterSpacing: '0.02em',
          ...labelStyle,
        }}
      >
        {label}
      </div>
    </div>
  )
}

// Small pink rotated annotation label — like a handwritten sticky note
function Annotation({ text, style }) {
  return (
    <div
      className="absolute hidden md:block pointer-events-none z-20 select-none"
      style={style}
    >
      <span
        className="font-inter text-pink font-bold text-xs bg-cream/80 px-2 py-1 rounded"
        style={{ fontSize: '0.7rem', letterSpacing: '0.02em' }}
      >
        {text}
      </span>
    </div>
  )
}

// Purely decorative background blobs and shapes
function BackgroundDoodles() {
  return (
    <>
      {/* Slime blob — top left */}
      <div
        className="absolute top-10 left-6 w-28 h-28 bg-slime/25 pointer-events-none"
        style={{ borderRadius: '60% 40% 70% 30% / 50% 60% 40% 50%', transform: 'rotate(-15deg)' }}
      />
      {/* Pink circle outline — top right */}
      <div
        className="absolute top-16 right-10 w-20 h-20 border-[3px] border-pink/35 rounded-full pointer-events-none"
      />
      {/* Pink blob — bottom left */}
      <div
        className="absolute bottom-20 left-14 w-24 h-24 bg-pink/15 pointer-events-none"
        style={{ borderRadius: '40% 60% 30% 70% / 60% 40% 70% 30%', transform: 'rotate(20deg)' }}
      />
      {/* Slime smear — bottom right */}
      <div
        className="absolute bottom-14 right-6 w-32 h-14 bg-slime/20 pointer-events-none"
        style={{ borderRadius: '50% 50% 60% 40% / 40% 60% 50% 50%', transform: 'rotate(-8deg)' }}
      />
      {/* Dot row — mid right */}
      <div className="absolute top-1/2 right-5 -translate-y-1/2 flex flex-col gap-3 pointer-events-none">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="w-2 h-2 rounded-full bg-ink/20" />
        ))}
      </div>

      {/* SVG starburst — decorative, top-center-ish */}
      <svg
        className="absolute top-8 left-1/2 -translate-x-1/2 pointer-events-none opacity-15"
        width="60"
        height="60"
        viewBox="0 0 60 60"
        aria-hidden="true"
      >
        {[0, 30, 60, 90, 120, 150].map((deg) => (
          <line
            key={deg}
            x1="30" y1="30"
            x2={30 + 25 * Math.cos((deg * Math.PI) / 180)}
            y2={30 + 25 * Math.sin((deg * Math.PI) / 180)}
            stroke="#1a0a00"
            strokeWidth="2.5"
            strokeLinecap="round"
          />
        ))}
      </svg>

      {/* SVG wobbly circle — bottom center */}
      <svg
        className="absolute bottom-10 left-1/2 -translate-x-1/2 pointer-events-none opacity-10"
        width="80"
        height="80"
        viewBox="0 0 80 80"
        aria-hidden="true"
      >
        <path
          d="M40,8 C55,6 72,14 74,30 C76,46 68,68 52,72 C36,76 12,68 8,52 C4,36 12,10 40,8 Z"
          fill="none"
          stroke="#1a0a00"
          strokeWidth="3"
        />
      </svg>

      {/* SVG zigzag line — left side */}
      <svg
        className="absolute left-0 top-1/3 pointer-events-none opacity-10"
        width="30"
        height="100"
        viewBox="0 0 30 100"
        aria-hidden="true"
      >
        <polyline
          points="15,0 28,16 2,32 28,48 2,64 28,80 15,100"
          fill="none"
          stroke="#FF2D78"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </>
  )
}
