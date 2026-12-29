import { useEffect, useRef, useState } from 'react'

const displayName = '\u00dfhzm'
const email = 'sshzmtrex@gmail.com'

interface SplashProps {
  onDone: () => void
}

export default function Splash({ onDone }: SplashProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [phase, setPhase] = useState<'idle' | 'running'>('idle')
  const onDoneRef = useRef(onDone)
  onDoneRef.current = onDone

  useEffect(() => {
    if (phase !== 'running') return
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    let W = canvas.width  = window.innerWidth
    let H = canvas.height = window.innerHeight
    let raf = 0

    function resize() {
      W = canvas.width  = window.innerWidth
      H = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', resize)

    // ── timing ───────────────────────────────────────────────────────
    const WET_DURATION   = 2800   // paper gets wet → gray → dark
    const MORPH_DURATION = 1000   // fade out to site
    const start = performance.now()

    // ── single accumulation canvas ───────────────────────────────────
    // We only ever paint darker on top — never reset or redraw white.
    // This prevents any flash.
    const accC = document.createElement('canvas')
    accC.width = W; accC.height = H
    const actx = accC.getContext('2d')!
    actx.fillStyle = '#ffffff'
    actx.fillRect(0, 0, W, H)

    // ── wet blob: paints a slightly darker soft patch ─────────────────
    let lastBlob = 0

    function spawnBlob(elapsed: number) {
      const p = Math.min(1, elapsed / WET_DURATION)
      const x = Math.random() * W
      const y = Math.random() * H
      const r = 50 + Math.random() * 100

      // darkness grows as paper gets wetter: subtle at first, deeper later
      const alpha = 0.04 + p * 0.07

      const g = actx.createRadialGradient(x, y, 0, x, y, r)
      g.addColorStop(0,   `rgba(0,0,0,${alpha})`)
      g.addColorStop(0.5, `rgba(0,0,0,${alpha * 0.5})`)
      g.addColorStop(1,   `rgba(0,0,0,0)`)
      actx.beginPath()
      actx.arc(x, y, r, 0, Math.PI * 2)
      actx.fillStyle = g
      actx.fill()

      // occasional thin fiber streak
      if (Math.random() < 0.35) {
        const len   = 15 + Math.random() * 50
        const angle = Math.random() * Math.PI * 2
        actx.beginPath()
        actx.moveTo(x, y)
        actx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len)
        actx.strokeStyle = `rgba(0,0,0,${alpha * 0.4})`
        actx.lineWidth   = 0.4 + Math.random() * 0.6
        actx.lineCap     = 'round'
        actx.stroke()
      }
    }

    function blobInterval(elapsed: number) {
      const p = Math.min(1, elapsed / WET_DURATION)
      return 180 - 150 * (p * p)   // 180ms → 30ms
    }

    function easeInOut(t: number) {
      return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t
    }

    let doneCalled = false

    function frame(now: number) {
      const elapsed = now - start
      const wetP    = Math.min(1, elapsed / WET_DURATION)

      // ── 1. spawn blobs onto accumulation canvas ───────────────────
      if (elapsed < WET_DURATION) {
        if (now - lastBlob > blobInterval(elapsed)) {
          spawnBlob(elapsed)
          lastBlob = now
        }
      }

      // ── 2. draw accumulation canvas as the whole frame ────────────
      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(accC, 0, 0)

      // ── 3. text fades out in first half of wet phase ──────────────
      const textAlpha = Math.max(0, 1 - easeInOut(Math.min(1, wetP * 2)))
      if (textAlpha > 0.01) {
        ctx.save()
        ctx.globalAlpha = textAlpha

        const fontSize = Math.min(W * 0.18, 180)
        ctx.font         = `700 ${fontSize}px 'Poppins:SemiBold', sans-serif`
        ctx.textAlign    = 'center'
        ctx.textBaseline = 'middle'
        ctx.fillStyle    = '#141414'
        ctx.fillText(displayName, W / 2, H / 2 - fontSize * 0.3)

        const emailSize = Math.max(13, Math.min(16, W * 0.022))
        ctx.font      = `400 ${emailSize}px 'Plus Jakarta Sans:Regular', sans-serif`
        ctx.fillStyle = 'rgba(20,20,20,0.4)'
        ctx.fillText(email, W / 2, H / 2 + fontSize * 0.38)

        ctx.restore()
      }

      // ── 4. morph: canvas opacity fades to 0, revealing site ───────
      const morphP = Math.max(0, Math.min(1,
        (elapsed - WET_DURATION) / MORPH_DURATION
      ))
      canvas.style.opacity = String(1 - easeInOut(morphP))

      if (morphP >= 1 && !doneCalled) {
        doneCalled = true
        cancelAnimationFrame(raf)
        window.removeEventListener('resize', resize)
        onDoneRef.current()
        return
      }

      raf = requestAnimationFrame(frame)
    }

    raf = requestAnimationFrame(frame)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [phase])

  return (
    <div className="fixed inset-0 z-50">
      {phase === 'running' && (
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full block" />
      )}

      {phase === 'idle' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center bg-white">
          <div className="flex flex-col items-center gap-5 select-none text-center px-6">
            <h1
              className="font-poppins-semibold font-semibold tracking-[-0.04em] text-[#141414] leading-none"
              style={{ fontSize: 'clamp(72px,18vw,180px)' }}
            >
              {displayName}
            </h1>
            <a
              href={`mailto:${email}`}
              className="font-jakarta-regular text-[15px] text-[#141414]/45 underline decoration-from-font [text-underline-position:from-font]"
            >
              {email}
            </a>
          </div>

          <button
            type="button"
            onClick={() => setPhase('running')}
            className="fixed bottom-7 right-7 font-jakarta-bold font-bold text-[13px] tracking-[0.18em] uppercase text-[#141414]/40 hover:text-[#141414] transition-colors duration-150"
          >
            nein
          </button>
        </div>
      )}
    </div>
  )
}
