import { ArrowUp, ArrowUpRight, Mail } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { Reveal } from './Reveal'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

export function Contact() {
  return (
    <footer
      id="contact"
      className="scroll-mt-20 px-4 pb-8 pt-6 sm:px-6 sm:pb-12 sm:pt-8 lg:px-8"
      aria-labelledby="contact-heading"
    >
      <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-navy/20 bg-periwinkle px-5 pb-7 pt-9 text-cream editorial-card-shadow sm:px-8 sm:pt-12 lg:px-10">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <div className="min-w-0 lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-butter">
              06 · Contact
            </p>
            <h2
              id="contact-heading"
              className="mt-1.5 font-display text-5xl font-extrabold uppercase leading-[0.88] text-cream sm:text-6xl lg:text-7xl"
            >
              Let&rsquo;s Build &amp; Connect
            </h2>
            <p className="mt-4 max-w-md text-base leading-relaxed text-cream/90">
              Open to hackathon collaborations, learning opportunities, feedback on my
              projects, and connecting with fellow builders and recruiters.
            </p>
          </div>

          <div className="grid min-w-0 gap-3 sm:grid-cols-2 lg:col-span-7">
            <a
              href={PROFILE.socials.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-cream/25 bg-periwinkle-dark/75 p-4 text-cream transition-all hover:-translate-y-0.5 hover:bg-butter hover:text-navy hover:border-navy"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cream/20 bg-navy/25 group-hover:border-navy/20 group-hover:bg-cream">
                  <GithubIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-75">
                    GitHub
                  </p>
                  <p className="break-words text-sm font-semibold leading-snug">
                    {PROFILE.socials.githubHandle}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={PROFILE.socials.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-cream/25 bg-periwinkle-dark/75 p-4 text-cream transition-all hover:-translate-y-0.5 hover:bg-butter hover:text-navy hover:border-navy"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cream/20 bg-navy/25 group-hover:border-navy/20 group-hover:bg-cream">
                  <LinkedinIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-75">
                    LinkedIn
                  </p>
                  <p className="break-words text-sm font-semibold leading-snug">
                    Tejaswi Gupta
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>

            <a
              href={`mailto:${PROFILE.socials.email}`}
              className="group flex min-w-0 items-center justify-between gap-3 rounded-2xl border border-cream/25 bg-periwinkle-dark/75 p-4 text-cream transition-all hover:-translate-y-0.5 hover:bg-butter hover:text-navy hover:border-navy sm:col-span-2"
            >
              <div className="flex min-w-0 items-center gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cream/20 bg-navy/25 group-hover:border-navy/20 group-hover:bg-cream">
                  <Mail className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <p className="text-[10px] font-bold uppercase tracking-[0.15em] opacity-75">
                    Email
                  </p>
                  <p className="break-all text-sm font-semibold leading-snug">
                    {PROFILE.socials.email}
                  </p>
                </div>
              </div>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-cream/20 pt-5 text-xs text-cream/80">
          <p>
            © {new Date().getFullYear()} {PROFILE.name} · {PROFILE.education.institution}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 rounded-full border border-cream/25 px-3.5 py-1.5 font-semibold text-cream transition-colors hover:bg-butter hover:text-navy hover:border-navy"
          >
            Back to top
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </Reveal>
    </footer>
  )
}
