import { useState } from 'react'
import { projects } from '../data/portfolio'
import { Section, Chip, ArrowLink } from './ui'
import { Lightbox, ShotGrid, ShotPreview, useLightbox } from './Gallery'

const featured = projects.filter((p) => p.featured)
const rest = projects.filter((p) => !p.featured)

function StatusBadge({ status }) {
  const tone =
    status === 'In Production' || status === 'Active' || status === 'Live'
      ? 'text-term'
      : status === 'Shipped'
        ? 'text-cyan'
        : 'text-dim'
  return (
    <span className="mono inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.14em]">
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          tone === 'text-term'
            ? 'bg-term pulse-dot'
            : tone === 'text-cyan'
              ? 'bg-cyan'
              : 'bg-dim'
        }`}
      />
      <span className={tone}>{status}</span>
    </span>
  )
}

function FeaturedCard({ project, index }) {
  const [open, setOpen] = useState(false)
  const lb = useLightbox(project.shots || [])

  return (
    <article className="card card-glow group overflow-hidden rounded-lg">
      {/* ── Header strip ─────────────────────────────────────── */}
      <div className="flex flex-wrap items-center gap-3 border-b border-line-soft bg-shell-2 px-6 py-3.5 sm:px-9">
        <span className="mono text-[11px] tracking-[0.18em] text-term">
          {String(index + 1).padStart(2, '0')}
        </span>
        <span className="h-px w-8 bg-line" />
        <span className="label">{project.kind}</span>
        <span className="ml-auto flex items-center gap-4">
          <StatusBadge status={project.status} />
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              className="mono rounded border border-term/30 px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-term transition-colors hover:bg-term hover:text-void"
            >
              live ↗
            </a>
          )}
        </span>
      </div>

      {/* ── Body + gallery ───────────────────────────────────── */}
      <div className="grid gap-0 lg:grid-cols-[1.05fr_1fr]">
        <div className="order-2 p-7 sm:p-9 lg:order-1">
          <h3 className="display text-3xl sm:text-4xl">{project.name}</h3>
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

        {/* ── Gallery panel ───────────────────────────────────── */}
        <div className="order-1 border-b border-line-soft bg-void p-6 sm:p-8 lg:order-2 lg:border-b-0 lg:border-l">
          <div className="mb-5 flex items-center gap-3">
            <span className="mono text-[11px] text-term">$</span>
            <span className="mono text-[12px] text-ash">
              ls ./screenshots
            </span>
            <span className="mono ml-auto text-[11px] text-dim">
              {project.shots?.length || 0} files
            </span>
          </div>

          {project.shots?.length ? (
            <ShotGrid shots={project.shots} onOpen={lb.open} />
          ) : (
            <div className="mono rounded-md border border-dashed border-line px-4 py-10 text-center text-[12px] text-dim">
              no screenshots
            </div>
          )}

          <div className="mt-6 flex items-center gap-3 border-t border-line-soft pt-5">
            <span className="mono text-[11px] tracking-[0.16em] text-dim">
              {project.year}
            </span>
            <span className="h-px flex-1 bg-line-soft" />
            <span className="mono text-[11px] text-dim">{project.kind}</span>
          </div>
        </div>
      </div>

      {project.shots?.length && (
        <Lightbox
          shots={project.shots}
          index={lb.index}
          onClose={lb.close}
          onPrev={lb.prev}
          onNext={lb.next}
        />
      )}
    </article>
  )
}

function CompactCard({ project }) {
  const lb = useLightbox(project.shots || [])

  return (
    <article className="card card-glow group flex flex-col rounded-lg">
      {project.shots?.length ? (
        <ShotPreview shot={project.shots[0]} onOpen={lb.open} />
      ) : (
        <div className="mb-5 flex aspect-[16/10] w-full items-center justify-center rounded-md border border-line bg-void">
          <span className="mono text-[11px] text-dim">no screenshots</span>
        </div>
      )}

      <div className="flex flex-1 flex-col p-6">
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
          {project.live && (
            <ArrowLink href={project.live}>live app</ArrowLink>
          )}
          {project.links?.[0] && (
            <ArrowLink href={project.links[0].href}>{project.links[0].label}</ArrowLink>
          )}
        </div>
      </div>

      {project.shots?.length && (
        <Lightbox
          shots={project.shots}
          index={lb.index}
          onClose={lb.close}
          onPrev={lb.prev}
          onNext={lb.next}
        />
      )}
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
