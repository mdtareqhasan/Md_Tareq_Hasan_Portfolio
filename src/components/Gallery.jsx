import { useCallback, useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

/**
 * Lightbox overlay: click a shot to open it full-screen, arrow keys to move.
 *
 * Rendered through a portal onto <body> — the project card has a CSS
 * transition on `transform`, which would otherwise make it a containing
 * block and trap the `position: fixed` overlay inside the card.
 */
export function Lightbox({ shots, index, onClose, onPrev, onNext }) {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowRight') onNext()
      if (e.key === 'ArrowLeft') onPrev()
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [onClose, onNext, onPrev])

  if (index === null || index === undefined) return null
  const shot = shots[index]

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex h-[100dvh] flex-col overflow-hidden bg-void/95 backdrop-blur-md"
      role="dialog"
      aria-modal="true"
      aria-label="Project screenshot viewer"
    >
      {/* Top bar */}
      <div className="flex items-center gap-3 px-4 py-3.5 sm:gap-4 sm:px-8 sm:py-4">
        <span className="mono shrink-0 text-[12px] text-dim">
          <span className="text-term">{String(index + 1).padStart(2, '0')}</span>
          <span className="mx-1.5 text-line">/</span>
          <span>{String(shots.length).padStart(2, '0')}</span>
        </span>
        <span className="mono hidden min-w-0 flex-1 truncate text-[12px] text-ash sm:block">
          {shot.alt}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Close viewer"
          className="mono ml-auto shrink-0 rounded border border-line px-3 py-1.5 text-[12px] text-ash transition-colors hover:border-term/50 hover:text-term"
        >
          esc ✕
        </button>
      </div>

      {/* Image */}
      <div className="flex min-h-0 flex-1 items-center justify-center px-4 pb-4 sm:px-16">
        <img
          src={shot.src}
          alt={shot.alt}
          className="max-h-[calc(100dvh-10rem)] w-auto max-w-full rounded-lg border border-line object-contain shadow-2xl sm:max-h-[calc(100vh-11rem)]"
        />
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4 pb-6">
        <button
          type="button"
          onClick={onPrev}
          aria-label="Previous image"
          className="mono rounded border border-line px-4 py-2 text-[12px] text-ash transition-colors hover:border-term/50 hover:text-term"
        >
          ← prev
        </button>
        <span className="mono text-[11px] text-dim">use ← → keys</span>
        <button
          type="button"
          onClick={onNext}
          aria-label="Next image"
          className="mono rounded border border-line px-4 py-2 text-[12px] text-ash transition-colors hover:border-term/50 hover:text-term"
        >
          next →
        </button>
      </div>
    </div>,
    document.body
  )
}

/**
 * Masonry-ish screenshot strip for a featured project.
 * Landscape shots fill the row; portrait (tall) shots sit in a side column.
 */
export function ShotGrid({ shots, onOpen }) {
  if (!shots?.length) return null

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {shots.map((shot, i) => (
        <button
          key={shot.src}
          type="button"
          onClick={() => onOpen(i)}
          className="group relative overflow-hidden rounded-md border border-line bg-shell transition-all duration-500 hover:border-term/40"
          style={shot.tall ? { gridRow: 'span 2' } : undefined}
        >
          <img
            src={shot.src}
            alt={shot.alt}
            loading="lazy"
            decoding="async"
            className={`w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] ${
              shot.tall ? 'aspect-[9/16]' : 'aspect-[16/10]'
            }`}
          />
          <span className="pointer-events-none absolute inset-0 bg-void/0 transition-colors duration-500 group-hover:bg-void/25" />
          <span className="mono pointer-events-none absolute bottom-2 right-2 rounded bg-void/85 px-2 py-0.5 text-[10px] text-ash opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            ↗ expand
          </span>
        </button>
      ))}
    </div>
  )
}

/**
 * Single screenshot preview for a compact project card.
 */
export function ShotPreview({ shot, onOpen }) {
  if (!shot) return null
  return (
    <button
      type="button"
      onClick={() => onOpen(0)}
      className="group relative mb-5 block aspect-[16/10] w-full overflow-hidden rounded-md border border-line bg-void"
      aria-label={`View screenshot: ${shot.alt}`}
    >
      <img
        src={shot.src}
        alt={shot.alt}
        loading="lazy"
        decoding="async"
        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-t from-void/70 via-transparent to-transparent" />
      <span className="mono pointer-events-none absolute bottom-2.5 right-3 rounded bg-void/85 px-2 py-0.5 text-[10px] text-ash opacity-0 transition-opacity duration-300 group-hover:opacity-100">
        ↗ expand
      </span>
    </button>
  )
}

/** Hook that wires up lightbox state for a list of shots. */
export function useLightbox(shots) {
  const [index, setIndex] = useState(null)

  const open = useCallback((i) => setIndex(i), [])
  const close = useCallback(() => setIndex(null), [])
  const prev = useCallback(
    () => setIndex((i) => (i === null ? null : (i - 1 + shots.length) % shots.length)),
    [shots.length]
  )
  const next = useCallback(
    () => setIndex((i) => (i === null ? null : (i + 1) % shots.length)),
    [shots.length]
  )

  return { index, open, close, prev, next }
}
