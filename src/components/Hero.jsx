import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/portfolio'
import { GithubIcon, LinkedinIcon } from './SocialIcons'

const SNAPSHOT_STATS = [
  { value: '03', label: 'Featured projects' },
  { value: '05', label: 'Hackathon logs' },
  { value: '03', label: 'Recognitions' },
]

export function Hero() {
  return (
    <section
      id="top"
      className="px-4 pb-6 pt-5 sm:px-6 sm:pb-8 sm:pt-7 lg:px-8"
      aria-label="Introduction"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-navy/20 bg-butter editorial-card-shadow">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-navy/80 sm:px-8">
          <span>Portfolio · {PROFILE.education.period}</span>
          <span>{PROFILE.education.institution}</span>
        </div>

        <div className="px-5 pb-8 pt-6 sm:px-8 sm:pb-10 sm:pt-8 lg:px-10">
          <p className="mb-1 text-xs font-semibold uppercase tracking-[0.16em] text-periwinkle-dark sm:text-sm">
            {PROFILE.education.year} · B.Tech CSE (AI &amp; ML)
          </p>

          <h1 className="font-display text-[clamp(3.6rem,11.5vw,8.6rem)] font-extrabold uppercase leading-[0.86] tracking-[-0.02em] text-navy">
            {PROFILE.name}
          </h1>

          <div className="my-6 h-px w-full bg-navy/15 sm:my-7" />

          <div className="grid gap-7 lg:grid-cols-12 lg:items-end lg:gap-10">
            <div className="lg:col-span-7">
              <p className="mb-3 font-display text-2xl font-bold uppercase leading-tight tracking-[0.01em] text-periwinkle-dark sm:text-3xl">
                {PROFILE.headline}
              </p>

              <p className="max-w-xl text-base leading-relaxed text-navy/85 sm:text-[17px]">
                {PROFILE.shortIntro}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 rounded-full border border-navy bg-navy px-6 py-3 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-periwinkle-dark hover:border-periwinkle-dark"
                >
                  Explore My Work
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-navy/35 bg-cream px-6 py-3 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-navy hover:bg-butter-soft"
                >
                  Get In Touch
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <div className="flex items-center gap-2 pl-1">
                  <a
                    href={PROFILE.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tejaswi Gupta on GitHub"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 bg-cream/80 text-navy transition-all hover:-translate-y-0.5 hover:bg-navy hover:text-butter"
                  >
                    <GithubIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={PROFILE.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Tejaswi Gupta on LinkedIn"
                    className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-navy/25 bg-cream/80 text-navy transition-all hover:-translate-y-0.5 hover:bg-navy hover:text-butter"
                  >
                    <LinkedinIcon className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-navy/20 bg-periwinkle p-5 text-cream sm:p-6">
                <div className="mb-4 flex items-center justify-between border-b border-cream/20 pb-3">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-butter">
                    At a Glance
                  </span>
                  <span className="font-script text-lg leading-none text-butter">
                    current chapter
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center">
                  {SNAPSHOT_STATS.map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-cream/15 bg-periwinkle-dark/55 px-2 py-3"
                    >
                      <p className="font-display text-3xl font-extrabold leading-none text-butter sm:text-4xl">
                        {item.value}
                      </p>
                      <p className="mt-1.5 text-[11px] font-medium leading-tight text-cream/90">
                        {item.label}
                      </p>
                    </div>
                  ))}
                </div>

                <p className="mt-4 text-xs leading-relaxed text-cream/85">
                  Exploring AI/ML &amp; web interfaces through hands-on hackathon builds.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
