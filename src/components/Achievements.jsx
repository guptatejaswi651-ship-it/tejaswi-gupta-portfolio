import { Award } from 'lucide-react'
import { ACHIEVEMENTS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function Achievements() {
  return (
    <section
      id="achievements"
      className="scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      aria-labelledby="achievements-heading"
    >
      <div className="mx-auto max-w-6xl">
        <Reveal className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-periwinkle-dark">
              05 · Recognition
            </p>
            <h2
              id="achievements-heading"
              className="mt-1 font-display text-5xl font-extrabold uppercase leading-[0.9] text-navy sm:text-6xl"
            >
              Achievements
            </h2>
          </div>
          <p className="inline-flex items-center gap-1.5 text-sm font-medium text-ink-muted">
            <Award className="h-4 w-4 text-periwinkle" />
            Milestones from hackathons &amp; competitions
          </p>
        </Reveal>

        <div className="mt-7 grid gap-5 md:grid-cols-3">
          {ACHIEVEMENTS.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 60}>
              <article className="flex h-full flex-col justify-between rounded-[24px] border border-navy/20 bg-cream-dark p-6 transition-transform duration-200 hover:-translate-y-1 offset-frame-navy">
                <div>
                  <div className="flex items-start justify-between border-b border-navy/15 pb-3">
                    <span className="font-display text-6xl font-extrabold leading-none text-periwinkle">
                      {item.number}
                    </span>
                    <span className="rounded-full border border-navy/15 bg-butter px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-navy">
                      {item.project}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-3xl font-extrabold uppercase leading-[1.02] text-navy sm:text-[34px]">
                    {item.award}
                  </h3>
                  <p className="mt-2 text-sm font-semibold text-periwinkle-dark">
                    {item.event}
                  </p>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-ink-muted">
                  {item.detail}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
