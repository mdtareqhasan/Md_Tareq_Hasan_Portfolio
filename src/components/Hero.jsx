import { useEffect, useState } from 'react'
import { profile, stats } from '../data/portfolio'
import { useReveal } from '../hooks'

const BOOT = [
  { t: '$ ', k: 'systemctl status tareq.portfolio --no-pager' },
  { t: '● active (running) — comilla, bd', tone: 'term' },
  { t: '', k: '', blank: true },
  { t: '$ ', k: 'cat ./about.md' },
]

function BootSequence() {
  const [step, setStep] = useState(0)

  useEffect(() => {
    if (step >= BOOT.length) return
    const delay = BOOT[step].blank ? 120 : 420
    const t = setTimeout(() => setStep((s) => s + 1), delay)
    return () => clearTimeout(t)
  }, [step])

  return (
    <div className="mono space-y-1.5 text-[13px] leading-relaxed">
      {BOOT.slice(0, step).map((line, i) => (
        <div key={i} className="flex flex-wrap items-baseline gap-x-1">
          {line.t && (
            <span className={line.tone === 'term' ? 'text-term' : 'text-term'}>{line.t}</span>
          )}
          {line.k && (
            <span className={line.tone === 'term' ? 'text-term' : 'text-bone'}>{line.k}</span>
          )}
        </div>
      ))}
      {step < BOOT.length && (
        <div className="flex items-baseline gap-x-1">
          <span className="text-term">{BOOT[step].t}</span>
          <span className="text-bone">{BOOT[step].k}</span>
          <span className="prompt-caret" />
        </div>
      )}
    </div>
  )
}

export default function Hero() {
  const ref = useReveal({ threshold: 0.05 })

  return (
    <section id="top" className="relative overflow-hidden px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36">
      {/* Backdrop layers */}
      <div className="pointer-events-none absolute inset-0 grid-bg opacity-70" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[520px] glow-term" />
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[420px] glow-cyan" />
      <div className="pointer-events-none absolute inset-0 scanlines" />

      <div ref={ref} className="reveal relative z-10 mx-auto w-full max-w-6xl">
        <div className="grid gap-14 lg:grid-cols-[1.35fr_1fr] lg:items-center lg:gap-16">
          {/* ── Left: editorial statement ───────────────────────── */}
          <div>
            <div className="mono inline-flex items-center gap-2.5 rounded-full border border-line bg-shell/70 px-3.5 py-1.5 backdrop-blur">
              <span className="h-1.5 w-1.5 rounded-full bg-term pulse-dot" />
              <span className="text-ash">{profile.availabilityNote}</span>
            </div>

            <h1 className="display mt-7 text-[13vw] leading-[0.88] sm:text-7xl md:text-[5.6rem] lg:text-[5.4rem]">
              <span className="block ink-gradient">Md. Tareq</span>
              <span className="block ink-gradient">Hasan</span>
            </h1>

            <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2">
              <span className="mono text-base text-term">{profile.role}</span>
              <span className="h-4 w-px bg-line" />
              <span className="mono text-base text-ash">{profile.tagline}</span>
            </div>

            <p className="mt-7 max-w-xl text-[15px] leading-relaxed text-ash sm:text-base">
              {profile.summary}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group mono inline-flex items-center gap-2 rounded-md bg-term px-5 py-3 text-[13px] font-medium text-void transition-all duration-300 hover:bg-bone hover:shadow-[0_0_36px_-6px_rgba(74,222,128,0.55)]"
              >
                <span>view projects</span>
                <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                  →
                </span>
              </a>
              <a
                href="/resume.pdf"
                download
                className="mono inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-[13px] text-bone transition-all duration-300 hover:border-term/50 hover:text-term"
              >
                download résumé ↓
              </a>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mono inline-flex items-center gap-2 px-2 py-3 text-[13px] text-dim transition-colors hover:text-term"
              >
                github ↗
              </a>
            </div>

            {/* Stats strip */}
            <dl className="mt-12 grid max-w-lg grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <dt className="display text-2xl text-bone sm:text-3xl">{s.value}</dt>
                  <dd className="label mt-1.5 leading-relaxed">{s.label}</dd>
                </div>
              ))}
            </dl>
          </div>

          {/* ── Right: terminal + photo ────────────────────────── */}
          <div className="relative">
            <div className="relative mx-auto w-full max-w-sm lg:max-w-none">
              {/* Photo with terminal frame */}
              <div className="card card-glow relative overflow-hidden rounded-lg">
                <div className="flex items-center gap-2 border-b border-line-soft bg-shell-2 px-4 py-2.5">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
                  <span className="mono ml-2 truncate text-[11px] text-dim">
                    tareq@portfolio:~/about
                  </span>
                </div>

                <div className="relative">
                  <img
                    src="/profile.webp"
                    alt="Md. Tareq Hasan"
                    width="1023"
                    height="1023"
                    className="aspect-square w-full object-cover object-top"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-shell via-transparent to-transparent opacity-80" />
                </div>

                <div className="border-t border-line-soft bg-shell px-4 py-3.5">
                  <BootSequence />
                </div>
              </div>

              {/* Floating status card */}
              <div className="card absolute -bottom-6 -left-4 hidden rounded-md px-4 py-3 shadow-2xl sm:block">
                <div className="mono flex items-center gap-2 text-[11px] text-dim">
                  <span className="h-1.5 w-1.5 rounded-full bg-term" />
                  LOCATION
                </div>
                <div className="mono mt-1.5 text-sm text-bone">{profile.location}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
