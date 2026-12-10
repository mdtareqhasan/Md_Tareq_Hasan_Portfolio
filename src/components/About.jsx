import { profile, timeline } from '../data/portfolio'
import { Section } from './ui'

export default function About() {
  return (
    <Section id="about" index="01" title="About" kicker="readme.md">
      <div className="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        {/* Narrative */}
        <div>
          <p className="text-lg leading-relaxed text-bone sm:text-xl sm:leading-relaxed">
            I build the{' '}
            <span className="text-term">backend of things that people actually
            use</span> — secure REST APIs, deployed systems, and the plumbing
            that keeps them running.
          </p>

          <div className="mt-7 space-y-5 text-[15px] leading-relaxed text-ash">
            <p>
              My focus is backend engineering with Java and Spring Boot, but I
              don't stay in one layer. I've shipped a live transport platform to
              a real university campus, built hospital software with an AI
              assistant baked in, and contributed to an autonomous AI security
              system — each one spanning design, implementation and deployment.
            </p>
            <p>
              What I care about is the boring stuff that makes software
              dependable:{' '}
              <span className="text-bone">proper auth</span>,{' '}
              <span className="text-bone">real database migrations</span>,{' '}
              <span className="text-bone">TLS in production</span>, and{' '}
              <span className="text-bone">documentation that actually matches
              the code</span>. I like building systems that survive contact with
              users.
            </p>
            <p>
              Outside of client work I practise DSA and System Design daily,
              write up what I learn, and contribute to open security tooling.
            </p>
          </div>

          <div className="mt-9 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="mono rounded-md border border-line px-4 py-2.5 text-[13px] text-bone transition-colors hover:border-term/50 hover:text-term"
            >
              {profile.email}
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mono rounded-md border border-line px-4 py-2.5 text-[13px] text-bone transition-colors hover:border-term/50 hover:text-term"
            >
              linkedin ↗
            </a>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          <div className="absolute left-[5px] top-2 h-[calc(100%-1rem)] w-px bg-line" />
          <ol className="space-y-7">
            {timeline.map((t) => (
              <li key={t.year + t.event} className="relative pl-8">
                <span className="absolute left-0 top-[6px] h-[11px] w-[11px] rounded-full border-2 border-term bg-ink" />
                <div className="mono text-[11px] tracking-[0.16em] text-term">
                  {t.year}
                </div>
                <p className="mt-1.5 text-[15px] leading-snug text-bone">
                  {t.event}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
