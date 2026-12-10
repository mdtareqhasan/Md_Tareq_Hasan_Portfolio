import { achievements, education, experience } from '../data/portfolio'
import { Section } from './ui'

export default function Experience() {
  return (
    <Section id="experience" index="04" title="Experience" kicker="cat experience.md">
      <div className="grid gap-14 lg:grid-cols-[1.3fr_1fr] lg:gap-16">
        {/* Roles */}
        <div className="space-y-10">
          {experience.map((job) => (
            <div key={job.role} className="group relative border-l border-line pl-6 transition-colors duration-500 hover:border-term/50">
              <span className="absolute -left-[4.5px] top-1.5 h-2 w-2 rounded-full bg-line transition-colors duration-500 group-hover:bg-term" />

              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <h3 className="display text-xl text-bone sm:text-2xl">{job.role}</h3>
                {job.current && (
                  <span className="mono rounded-full border border-term/30 bg-term/5 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-term">
                    current
                  </span>
                )}
              </div>

              <div className="mono mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
                <span className="text-term">{job.org}</span>
                <span className="text-dim">·</span>
                <span className="text-dim">{job.period}</span>
              </div>

              <ul className="mt-5 space-y-3">
                {job.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[14px] leading-relaxed text-ash">
                    <span className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-term/70" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Right column */}
        <div className="space-y-12">
          {/* Education */}
          <div>
            <p className="label mb-5">Education</p>
            {education.map((e) => (
              <div key={e.degree} className="card rounded-lg p-6">
                <h3 className="display text-xl leading-snug text-bone">{e.degree}</h3>
                <div className="mono mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[12px]">
                  <span className="text-term">{e.org}</span>
                  <span className="text-dim">·</span>
                  <span className="text-dim">{e.period}</span>
                </div>

                <div className="mt-5 flex items-center gap-4 border-t border-line-soft pt-5">
                  <div className="flex-1">
                    <div className="mono text-[11px] tracking-[0.14em] text-dim">CGPA</div>
                    <div className="display mt-1 text-3xl text-bone">{e.detail.split('/')[0].trim()}</div>
                  </div>
                  <div className="text-right">
                    <div className="mono text-[11px] tracking-[0.14em] text-dim">OUT OF</div>
                    <div className="display mt-1 text-3xl text-dim">4.00</div>
                  </div>
                </div>

                {/* Progress bar */}
                <div className="mt-4 h-1 w-full overflow-hidden rounded-full bg-line-soft">
                  <div
                    className="h-full rounded-full bg-term"
                    style={{ width: `${(parseFloat(e.detail) / 4) * 100}%` }}
                  />
                </div>

                <p className="mt-4 text-[13px] leading-relaxed text-dim">{e.note}</p>
              </div>
            ))}
          </div>

          {/* Achievements */}
          <div>
            <p className="label mb-5">Achievements</p>
            <ul className="space-y-3">
              {achievements.map((a) => (
                <li key={a.title} className="card rounded-lg p-5">
                  <div className="flex items-start gap-3">
                    <span className="mono mt-0.5 text-term">▸</span>
                    <div>
                      <h4 className="text-[14px] font-semibold text-bone">{a.title}</h4>
                      <p className="mt-1.5 text-[13px] leading-relaxed text-dim">{a.detail}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  )
}
