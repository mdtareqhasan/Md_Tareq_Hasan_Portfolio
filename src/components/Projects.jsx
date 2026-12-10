import { useState } from 'react'
import { projects } from '../data/portfolio'
import { Section, Chip, ArrowLink } from './ui'

const featured = projects.filter((p) => p.featured)
const rest = projects.filter((p) => !p.featured)

function StatusBadge({ status }) {
  const tone =
    status === 'In Production' || status === 'Active'
      ? 'text-term'
      : status === 'Shipped'
        ? 'text-cyan'
        : 'text-dim'
  return (
    <span className="mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em]">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'text-term' ? 'bg-term pulse-dot' : tone === 'text-cyan' ? 'bg-cyan' : 'bg-dim'
        }`}
      />
      <span className={tone}>{status}</span>
    </span>
  )
}

function FeaturedCard({ project, index }) {
  const [open, setOpen] = useState(false)

  return (
    <article className="card card-glow group overflow-hidden rounded-lg">
      <div className="grid gap-0 lg:grid-cols-[1.15fr_1fr]">
        {/* Body */}
        <div className="order-2 p-7 sm:p-9 lg:order-1">
          <div className="flex flex-wrap items-center gap-3">
            <span className="mono text-[11px] tracking-[0.18em] text-term">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="h-px w-8 bg-line" />
            <span className="label">{project.kind}</span>
            <span className="ml-auto">
              <StatusBadge status={project.status} />
            </span>
          </div>

          <h3 className="display mt-5 text-3xl sm:text-4xl">{project.name}</h3>
          {project.subtitle && (
            <p className="mono mt-2 text-[13px] text-dim">{project.subtitle}</p>
          )}

          <p className="mt-5 text-[15px] leading-relaxed text-ash">
            {project.description}
          </p>

          <p
            className={`mt-4 overflow-hidden text-[15px] leading-relaxed text-ash transition-all duration-500 ${
              open ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
            }`}
          >
            {project.long}
          </p>

          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            className="mono mt-4 inline-flex items-center gap-1.5 text-[12px] text-term transition-opacity hover:opacity-75"
            aria-expanded={open}
          >
            {open ? 'collapse −' : 'read more +'}
          </button>

          <ul className="mt-6 space-y-2.5">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-[14px] leading-relaxed text-ash">
                <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-term" />
                {h}
              </li>
            ))}
          </ul>

          <div className="mt-7 flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <Chip key={s} tone="term">
                {s}
              </Chip>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-line-soft pt-6">
            <ArrowLink href={project.repo}>source code</ArrowLink>
            {project.links?.map((l) => (
              <ArrowLink key={l.href} href={l.href}>
                {l.label}
              </ArrowLink>
            ))}
          </div>
        </div>

        {/* Visual panel — terminal mock of the project */}
        <div className="relative order-1 flex flex-col justify-between overflow-hidden border-b border-line-soft bg-void p-7 sm:p-9 lg:order-2 lg:border-b-0 lg:border-l">
          <div className="pointer-events-none absolute inset-0 grid-bg opacity-60" />
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-term/10 blur-3xl" />

          <div className="relative">
            <div className="mono flex items-center gap-2 text-[11px] text-dim">
              <span className="text-term">$</span> tree --depth 2 {project.id}
            </div>

            <div className="mono mt-5 space-y-1 text-[12px] leading-relaxed">
              <div className="text-bone">{project.id}/</div>
              {project.stack.slice(0, 6).map((s, i) => (
                <div key={s} className="text-ash" style={{ paddingLeft: `${(i % 3) * 10 + 10}px` }}>
                  ├── {s.toLowerCase().replace(/\s+/g, '-')}
                </div>
              ))}
              <div className="text-dim">└── README.md</div>
            </div>
          </div>

          <div className="relative mt-8 border-t border-line-soft pt-6">
            <div className="mono text-[11px] tracking-[0.16em] text-dim">
              {project.year}
            </div>
            <div className="display mt-1.5 text-xl text-bone">{project.kind}</div>
          </div>
        </div>
      </div>
    </article>
  )
}

function CompactCard({ project }) {
  return (
    <article className="card card-glow group flex flex-col rounded-lg p-6">
      <div className="flex items-center gap-3">
        <span className="label">{project.kind}</span>
        <span className="ml-auto mono text-[11px] text-dim">{project.year}</span>
      </div>

      <h3 className="display mt-4 text-2xl transition-colors duration-300 group-hover:text-term">
        {project.name}
      </h3>
      {project.subtitle && (
        <p className="mono mt-1.5 text-[12px] text-dim">{project.subtitle}</p>
      )}

      <p className="mt-4 flex-1 text-[14px] leading-relaxed text-ash">
        {project.description}
      </p>

      <div className="mt-5 flex flex-wrap gap-1.5">
        {project.stack.slice(0, 4).map((s) => (
          <span
            key={s}
            className="mono rounded border border-line-soft px-2 py-0.5 text-[11px] text-dim transition-colors group-hover:text-ash"
          >
            {s}
          </span>
        ))}
        {project.stack.length > 4 && (
          <span className="mono px-1.5 py-0.5 text-[11px] text-dim">
            +{project.stack.length - 4}
          </span>
        )}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line-soft pt-4">
        <ArrowLink href={project.repo}>repo</ArrowLink>
        {project.links?.[0] && (
          <ArrowLink href={project.links[0].href}>{project.links[0].label}</ArrowLink>
        )}
      </div>
    </article>
  )
}

export default function Projects() {
  return (
    <Section id="projects" index="03" title="Projects" kicker="ls ./projects">
      <div className="space-y-6">
        {featured.map((p, i) => (
          <FeaturedCard key={p.id} project={p} index={i} />
        ))}
      </div>

      <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((p) => (
          <CompactCard key={p.id} project={p} />
        ))}
      </div>

      <div className="mt-12 flex justify-center">
        <a
          href="https://github.com/mdtareqhasan?tab=repositories"
          target="_blank"
          rel="noopener noreferrer"
          className="mono group inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-[13px] text-bone transition-all duration-300 hover:border-term/50 hover:text-term"
        >
          <span className="text-term">$</span> browse all 21 repositories
          <span className="transition-transform duration-300 group-hover:translate-x-0.5">
            ↗
          </span>
        </a>
      </div>
    </Section>
  )
}
