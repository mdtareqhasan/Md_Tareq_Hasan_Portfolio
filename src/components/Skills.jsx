import { marqueeItems, skills, tools } from '../data/portfolio'
import { Section } from './ui'

export default function Skills() {
  return (
    <Section id="skills" index="02" title="Skills" kicker="stack.yaml">
      {/* Ticker */}
      <div className="marquee-mask mb-14 overflow-hidden border-y border-line py-4">
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex shrink-0 items-center">
              {marqueeItems.map((m) => (
                <span key={`${dup}-${m}`} className="mono flex items-center">
                  <span className="px-6 text-[13px] text-ash">{m}</span>
                  <span className="text-term">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Skill groups */}
      <div className="grid gap-px overflow-hidden rounded-lg border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skills.map((g) => (
          <div key={g.key} className="group bg-shell p-6 transition-colors duration-500 hover:bg-shell-2">
            <div className="mono mb-4 flex items-center gap-2 text-[11px] tracking-[0.16em] text-term">
              <span className="h-1 w-1 rounded-full bg-term" />
              {g.group.toUpperCase()}
            </div>
            <ul className="flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li
                  key={item}
                  className="mono rounded border border-line-soft bg-ink px-2.5 py-1 text-[12px] text-ash transition-colors duration-300 group-hover:border-line group-hover:text-bone"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Tools */}
      <div className="mt-10">
        <p className="label mb-4">Tools &amp; Environment</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3">
          {tools.map((t) => (
            <span key={t} className="mono text-[13px] text-dim transition-colors hover:text-term">
              {t}
            </span>
          ))}
        </div>
      </div>
    </Section>
  )
}
