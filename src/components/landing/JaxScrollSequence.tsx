import { useEffect, useRef, useState } from 'react'
import { keyStatements } from '../../data/keyStatements'

/** Must match files in `public/jax-sequence` (frame_0001.jpg …). */
const FRAME_COUNT = 130

/**
 * Easing toward live scroll progress (lower = smoother / more inertia; higher = snappier).
 * rAF samples scroll every frame while visible, so we can keep this fairly low.
 */
const PROGRESS_EASE = 0.085

const getFrameSrc = (index: number) =>
  `/jax-sequence/frame_${String(index + 1).padStart(4, '0')}.jpg`

type CoverDims = { x: number; y: number; w: number; h: number }

function getCoverDims(
  canvasW: number,
  canvasH: number,
  img: HTMLImageElement,
): CoverDims | null {
  if (!img.complete || img.naturalWidth === 0) return null
  const ratio = img.naturalWidth / img.naturalHeight || 1
  const h = canvasH
  const w = h * ratio
  const x = (canvasW - w) / 2
  return { x, y: 0, w, h }
}

export function JaxScrollSequence() {
  const sectionRef = useRef<HTMLDivElement | null>(null)
  const canvasRef = useRef<HTMLCanvasElement | null>(null)

  const [images] = useState<HTMLImageElement[]>(() =>
    Array.from({ length: FRAME_COUNT }, (_, i) => {
      const img = new Image()
      img.src = getFrameSrc(i)
      return img
    }),
  )

  useEffect(() => {
    const section = sectionRef.current
    const canvas = canvasRef.current
    if (!section || !canvas) return

    const ctx = canvas.getContext('2d')
    if (!ctx) return

    ctx.imageSmoothingEnabled = true
    ctx.imageSmoothingQuality = 'high'

    let targetProgress = 0
    let shownProgress = 0
    let rafId = 0
    let inView = false
    /** Matches ctx scale from `resize` — used to clear in device pixels before drawing. */
    let dprCss = 1

    const readScrollProgress = (): number => {
      const rect = section.getBoundingClientRect()
      const viewportHeight = window.innerHeight || document.documentElement.clientHeight
      const totalScrollable = rect.height - viewportHeight
      if (totalScrollable <= 0) return 0
      const clamped = Math.min(Math.max(-rect.top, 0), totalScrollable)
      return clamped / totalScrollable
    }

    const clearCanvasBitmap = () => {
      ctx.setTransform(1, 0, 0, 1, 0, 0)
      ctx.clearRect(0, 0, canvas.width, canvas.height)
      ctx.setTransform(dprCss, 0, 0, dprCss, 0, 0)
    }

    /** Same destination rect for both blended frames — avoids horizontal “jitter” from per-frame letterboxing. */
    const syncScrollCopyVars = (progress: number) => {
      const idx = Math.min(2, Math.floor(progress * 3))
      const localT = Math.min(1, Math.max(0, progress * 3 - idx))
      section.style.setProperty('--jax-seg', String(idx))
      section.style.setProperty('--jax-local', String(localT))
      section.style.setProperty('--jax-p', progress.toFixed(5))
      section.dataset.jaxSeg = String(idx)
    }

    const drawAtProgress = (progress: number) => {
      const cw = canvas.clientWidth
      const ch = canvas.clientHeight
      if (cw < 1 || ch < 1) return

      const floatIdx = Math.min(FRAME_COUNT - 1, Math.max(0, progress * (FRAME_COUNT - 1)))
      const lower = Math.floor(floatIdx)
      const upper = Math.min(lower + 1, FRAME_COUNT - 1)
      const t = floatIdx - lower

      const imgLo = images[lower]
      const imgHi = images[upper]

      const dimsLo = getCoverDims(cw, ch, imgLo)
      const dimsHi = getCoverDims(cw, ch, imgHi)
      const ref = dimsLo ?? dimsHi
      if (!ref) {
        clearCanvasBitmap()
        return
      }

      clearCanvasBitmap()

      if (lower === upper || t < 0.0005) {
        const src = dimsLo ? imgLo : imgHi
        if (src) {
          ctx.globalAlpha = 1
          ctx.drawImage(src, ref.x, ref.y, ref.w, ref.h)
        }
        return
      }

      if (dimsLo) {
        ctx.globalAlpha = 1 - t
        ctx.drawImage(imgLo, ref.x, ref.y, ref.w, ref.h)
      }
      if (dimsHi) {
        ctx.globalAlpha = Math.max(0, Math.min(1, t))
        ctx.drawImage(imgHi, ref.x, ref.y, ref.w, ref.h)
      }
      ctx.globalAlpha = 1
    }

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio ?? 1, 2)
      dprCss = dpr
      const w = window.innerWidth
      const h = window.innerHeight
      canvas.width = Math.max(1, Math.floor(w * dpr))
      canvas.height = Math.max(1, Math.floor(h * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.imageSmoothingEnabled = true
      ctx.imageSmoothingQuality = 'high'
      drawAtProgress(shownProgress)
      syncScrollCopyVars(shownProgress)
    }

    const tick = () => {
      if (!inView) {
        rafId = 0
        return
      }
      targetProgress = readScrollProgress()
      shownProgress += (targetProgress - shownProgress) * PROGRESS_EASE
      if (Math.abs(targetProgress - shownProgress) < 1e-5) {
        shownProgress = targetProgress
      }
      drawAtProgress(shownProgress)
      syncScrollCopyVars(shownProgress)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (!inView || rafId !== 0) return
      rafId = requestAnimationFrame(tick)
    }

    const stopLoop = () => {
      if (rafId !== 0) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const init = () => {
      targetProgress = readScrollProgress()
      shownProgress = targetProgress
      resize()
      syncScrollCopyVars(shownProgress)
    }

    /** IntersectionObserver can fire after first paint — prime loop if already on screen. */
    const primeVisibility = () => {
      const r = section.getBoundingClientRect()
      const vh = window.innerHeight || document.documentElement.clientHeight
      inView = r.bottom > 0 && r.top < vh
      if (inView) startLoop()
    }

    const onAnyFrameLoad = () => {
      drawAtProgress(shownProgress)
    }

    images.forEach((img) => img.addEventListener('load', onAnyFrameLoad))

    const io = new IntersectionObserver(
      ([e]) => {
        inView = e?.isIntersecting ?? false
        if (inView) startLoop()
        else stopLoop()
      },
      { root: null, rootMargin: '80px 0px', threshold: 0 },
    )
    io.observe(section)

    if (images[0]?.complete && images[0].naturalWidth > 0) {
      init()
      primeVisibility()
    } else if (images[0]) {
      images[0].addEventListener('load', () => {
        init()
        primeVisibility()
      }, { once: true })
    }

    window.addEventListener('resize', resize)

    return () => {
      io.disconnect()
      images.forEach((img) => img.removeEventListener('load', onAnyFrameLoad))
      stopLoop()
      window.removeEventListener('resize', resize)
    }
  }, [images])

  return (
    <section className="jax-scroll-section" ref={sectionRef} data-jax-seg="0">
      <div className="jax-scroll-inner">
        <canvas ref={canvasRef} className="jax-scroll-canvas" />
        <div className="jax-scroll-overlay">
          <div className="container jax-scroll-copy jax-scroll-ksp">
            <header className="jax-ksp-hero" aria-label="Sequence context">
              <div className="jax-ksp-hero__row">
                <div className="jax-ksp-hero__brand">
                  <span className="jax-ksp-hero__beacon" aria-hidden />
                  <span className="jax-ksp-hero__brand-text">Florida Digital Twin</span>
                </div>
                <p className="jax-ksp-hero__title">Jacksonville · aerial sequence</p>
                <div className="jax-ksp-hero__cue" aria-hidden>
                  <span className="jax-ksp-hero__cue-line" />
                  <span className="jax-ksp-hero__cue-label">Scroll</span>
                </div>
              </div>
              <p className="jax-ksp-hero__sub">
                Glide through the strip—three beats surface in the dock: Purpose, Definition, Proposition.
              </p>
            </header>
            <div className="jax-ksp-board">
              <div className="jax-ksp-dock">
                <div className="jax-ksp-dock__rail">
                  <div className="jax-ksp-dock__progress" aria-hidden>
                    <div className="jax-ksp-dock__progress-fill" />
                  </div>
                  <ol className="jax-ksp-dock__steps">
                    {keyStatements.map((row, i) => (
                      <li key={row.title} className="jax-ksp-dock__step" data-step={i}>
                        <span className="jax-ksp-dock__step-num">{String(i + 1).padStart(2, '0')}</span>
                        <span className="jax-ksp-dock__step-label">{row.title}</span>
                      </li>
                    ))}
                  </ol>
                </div>
                <div className="jax-ksp-dock__body">
                  {keyStatements.map((row, i) => (
                    <div
                      className="jax-ksp-row"
                      key={row.title}
                      style={{ ['--jax-row' as string]: String(i) }}
                    >
                      <div className="jax-ksp-left">
                        <p className="jax-ksp-label">{row.title}</p>
                        <p className="jax-ksp-question">{row.question}</p>
                      </div>
                      <div className="jax-ksp-right">
                        <p className="jax-ksp-answer">{row.body}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
