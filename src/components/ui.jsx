import { useReveal } from '../hooks'

/** Section wrapper with a monospace section heading + hairline rule. */
export function Section({ id, index, title, kicker, children, className = '' }) {
  const ref = useReveal()

  return (
    <section id={id} className={`relative scroll-mt-24 px-5 sm:px-8 ${className}`}>
      <div ref={ref} className="reveal mx-auto w-full max-w-6xl">
        <header className="mb-10 sm:mb-14">
          <div className="flex items-center gap-3">
            <span className="mono text-term">{index}</span>
            <span className="h-px flex-1 bg-line" />
            {kicker && <span className="label hidden sm:block">{kicker}</span>}
          </div>
          <h2 className="display mt-4 text-3xl sm:text-4xl md:text-5xl">{title}</h2>
        </header>
        {children}
      </div>
    </section>
  )
}

/** Small terminal-style label chip. */
export function Chip({ children, tone = 'default', className = '' }) {
  const tones = {
    default: 'border-line text-ash',
    term: 'border-term/30 text-term bg-term/5',
    cyan: 'border-cyan/30 text-cyan bg-cyan/5',
    amber: 'border-amber/30 text-amber bg-amber/5',
  }
  return (
    <span
      className={`mono inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] leading-5 ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  )
}

/** Square arrow link used for repo/external links. */
export function ArrowLink({ href, children, className = '' }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group inline-flex items-center gap-1.5 text-sm font-medium text-bone transition-colors hover:text-term ${className}`}
    >
      <span className="link-underline">{children}</span>
      <span className="inline-block transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
        ↗
      </span>
    </a>
  )
}

/** Terminal window frame with traffic-light dots and a path label. */
export function Terminal({ title, children, className = '' }) {
  return (
    <div className={`card overflow-hidden rounded-lg ${className}`}>
      <div className="flex items-center gap-2 border-b border-line-soft bg-shell-2 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <span className="mono ml-2 truncate text-[11px] text-dim">{title}</span>
      </div>
      <div className="bg-shell">{children}</div>
    </div>
  )
}

/** Section divider. */
export function Divider() {
  return <div className="mx-auto h-px w-full max-w-6xl bg-line" />
}
