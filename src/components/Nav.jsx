import { useEffect, useState } from 'react'
import { nav, profile } from '../data/portfolio'
import { useActiveSection, useScrolled } from '../hooks'

const sectionIds = nav.map((n) => n.id)

function Prompt() {
  return (
    <a
      href="#top"
      className="mono group flex shrink-0 items-center gap-1.5 text-[13px] text-ash transition-colors hover:text-term"
    >
      <span className="text-term">tareq@portfolio</span>
      <span className="text-dim">:</span>
      <span className="text-bone">~</span>
      <span className="text-dim">$</span>
      <span className="prompt-caret" />
    </a>
  )
}

export default function Nav() {
  const scrolled = useScrolled(16)
  const active = useActiveSection(sectionIds)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [open])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'border-b border-line bg-ink/85 backdrop-blur-xl'
            : 'border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-14 w-full max-w-6xl items-center gap-6 px-5 sm:px-8">
          <Prompt />

          <nav className="ml-auto hidden items-center gap-1 md:flex">
            {nav.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`mono relative rounded px-3 py-1.5 transition-colors ${
                  active === item.id ? 'text-term' : 'text-dim hover:text-bone'
                }`}
              >
                {item.label}
                {active === item.id && (
                  <span className="absolute inset-x-3 -bottom-px h-px bg-term" />
                )}
              </a>
            ))}
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mono ml-2 rounded border border-line px-3 py-1.5 text-ash transition-colors hover:border-term/40 hover:text-term"
            >
              github ↗
            </a>
          </nav>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={open}
            className="mono ml-auto flex h-8 w-8 items-center justify-center rounded border border-line text-ash transition-colors hover:text-term md:hidden"
          >
            {open ? '✕' : '≡'}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <div
        className={`fixed inset-0 z-40 bg-void/95 backdrop-blur-md transition-opacity duration-300 md:hidden ${
          open ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
        onClick={() => setOpen(false)}
      >
        <nav
          className="mt-14 flex flex-col px-5 sm:px-8"
          onClick={(e) => e.stopPropagation()}
        >
          {nav.map((item, i) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={() => setOpen(false)}
              className="mono flex items-center gap-3 border-b border-line-soft py-5 text-bone transition-colors hover:text-term"
              style={{ transitionDelay: `${i * 40}ms` }}
            >
              <span className="text-term">0{i + 1}</span>
              <span className="text-lg">{item.label}</span>
              <span className="ml-auto text-dim">$ {item.cmd}</span>
            </a>
          ))}
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="mono mt-8 flex items-center gap-3 py-3 text-term"
          >
            github ↗
          </a>
        </nav>
      </div>
    </>
  )
}
