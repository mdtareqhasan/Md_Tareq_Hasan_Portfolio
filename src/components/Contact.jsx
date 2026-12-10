import { profile } from '../data/portfolio'
import { Section } from './ui'

const channels = [
  {
    label: 'Email',
    value: profile.email,
    href: `mailto:${profile.email}`,
    cmd: 'send mail',
  },
  {
    label: 'GitHub',
    value: 'mdtareqhasan',
    href: profile.github,
    cmd: 'git clone',
  },
  {
    label: 'LinkedIn',
    value: 'md-tareq-hasan',
    href: profile.linkedin,
    cmd: 'connect',
  },
  {
    label: 'Résumé',
    value: 'Md_Tareq_Hasan_Resume.pdf',
    href: '/resume.pdf',
    cmd: 'cat resume.pdf',
  },
]

export default function Contact() {
  return (
    <Section id="contact" index="05" title="Contact" kicker="./contact.sh">
      <div className="grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        {/* Left: pitch */}
        <div>
          <h3 className="display text-3xl leading-tight sm:text-4xl">
            Let's build something{' '}
            <span className="ink-green">worth deploying.</span>
          </h3>

          <p className="mt-6 max-w-md text-[15px] leading-relaxed text-ash">
            I'm currently open to internships, part-time roles and collaboration
            on backend, full-stack and AI-security projects. If you're hiring or
            building something interesting, my inbox is open.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="group mono inline-flex items-center gap-2 rounded-md bg-term px-5 py-3 text-[13px] font-medium text-void transition-all duration-300 hover:bg-bone hover:shadow-[0_0_36px_-6px_rgba(74,222,128,0.55)]"
            >
              <span>send email</span>
              <span className="transition-transform duration-300 group-hover:translate-x-0.5">
                →
              </span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mono inline-flex items-center gap-2 rounded-md border border-line px-5 py-3 text-[13px] text-bone transition-all duration-300 hover:border-term/50 hover:text-term"
            >
              view github ↗
            </a>
          </div>
        </div>

        {/* Right: terminal contact card */}
        <div className="card overflow-hidden rounded-lg">
          <div className="flex items-center gap-2 border-b border-line-soft bg-shell-2 px-4 py-2.5">
            <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
            <span className="mono ml-2 truncate text-[11px] text-dim">
              contact@comilla:~ reach out
            </span>
          </div>

          <div className="space-y-1 p-5 sm:p-6">
            <div className="mono flex items-baseline gap-1 text-[13px]">
              <span className="text-term">$</span>
              <span className="text-bone">./contact.sh --all</span>
              <span className="prompt-caret" />
            </div>

            {channels.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith('http') ? '_blank' : undefined}
                rel={c.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                download={c.label === 'Résumé' ? 'Md_Tareq_Hasan_Resume.pdf' : undefined}
                className="group flex flex-wrap items-center gap-x-3 gap-y-1 rounded px-2 py-2.5 transition-colors hover:bg-shell-2"
              >
                <span className="mono w-16 shrink-0 text-[11px] uppercase tracking-[0.14em] text-dim group-hover:text-term">
                  {c.label}
                </span>
                <span className="mono text-[13px] text-bone group-hover:text-term">
                  {c.value}
                </span>
                <span className="mono ml-auto hidden text-[11px] text-dim sm:block">
                  $ {c.cmd}
                </span>
              </a>
            ))}

            <div className="mono mt-4 border-t border-line-soft pt-4 text-[12px] text-dim">
              <span className="text-term">$</span> availability --status
              <div className="mt-1.5 flex items-center gap-2 text-term">
                <span className="h-1.5 w-1.5 rounded-full bg-term pulse-dot" />
                {profile.availabilityNote}
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  )
}
