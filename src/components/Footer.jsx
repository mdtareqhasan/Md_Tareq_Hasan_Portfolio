import { nav, profile } from '../data/portfolio'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-line px-5 py-14 sm:px-8">
      <div className="mx-auto w-full max-w-6xl">
        <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
          <div>
            <div className="mono flex items-center gap-2 text-[13px]">
              <span className="text-term">tareq@portfolio</span>
              <span className="text-dim">:</span>
              <span className="text-bone">~</span>
              <span className="text-dim">$</span>
              <span className="text-ash">cat README.md</span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-dim">
              Designed and built from scratch. Terminal-meets-editorial — one
              interface, two personalities.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-x-12 gap-y-3 sm:gap-x-20">
            <div>
              <p className="label mb-4">Navigate</p>
              <ul className="space-y-2.5">
                {nav.map((n) => (
                  <li key={n.id}>
                    <a
                      href={`#${n.id}`}
                      className="mono text-sm text-ash transition-colors hover:text-term"
                    >
                      {n.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="label mb-4">Elsewhere</p>
              <ul className="space-y-2.5">
                <li>
                  <a
                    href={profile.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono text-sm text-ash transition-colors hover:text-term"
                  >
                    GitHub ↗
                  </a>
                </li>
                <li>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mono text-sm text-ash transition-colors hover:text-term"
                  >
                    LinkedIn ↗
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="mono text-sm text-ash transition-colors hover:text-term"
                  >
                    Email ↗
                  </a>
                </li>
                <li>
                  <a
                    href="/resume.pdf"
                    download
                    className="mono text-sm text-ash transition-colors hover:text-term"
                  >
                    Résumé ↓
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mono mt-12 flex flex-col gap-2 border-t border-line-soft pt-6 text-[11px] text-dim sm:flex-row sm:items-center sm:justify-between">
          <span>
            © {year} {profile.name}. All rights reserved.
          </span>
          <span className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 rounded-full bg-term pulse-dot" />
            Built with React, Vite &amp; Tailwind CSS
          </span>
        </div>
      </div>
    </footer>
  )
}
