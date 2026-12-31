import { ArrowRight } from 'lucide-react'
import { HACKATHONS } from '../data/portfolio'
import { Reveal } from './Reveal'

export function Hackathons() {
  return (
    <section
      id="hackathons"
      className="scroll-mt-20 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      aria-labelledby="hackathons-heading"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-navy/20 bg-butter px-5 py-8 editorial-card-shadow sm:px-8 sm:py-11 lg:px-10 lg:py-12">
        <Reveal className="flex flex-col gap-3 border-b border-navy/15 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-periwinkle-dark">
              04 · Hackathons &amp; Experiences
            </p>
            <h2
              id="hackathons-heading"
              className="mt-1 font-display text-5xl font-extrabold uppercase leading-[0.9] text-navy sm:text-6xl"
            >
              Hackathon Journey
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-navy/80 sm:text-right">
            Events where I tested ideas under real constraints, collaborated with
            teams, and shipped solo prototypes.
          </p>
        </Reveal>

        <div className="mt-7 grid gap-4 md:grid-cols-2">
          {HACKATHONS.map((item, idx) => {
            const isFullWidth = Boolean(item.workflow)
            return (
              <Reveal
                key={item.id}
                delay={idx * 45}
                className={isFullWidth ? 'md:col-span-2' : ''}
              >
                <article className="flex h-full flex-col justify-between rounded-2xl border border-navy/18 bg-cream p-5 sm:p-6">
                  <div>
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <span className="font-display text-xl font-extrabold text-periwinkle">
                        0{idx + 1}
                      </span>
                      <span className="rounded-full border border-navy/15 bg-butter-soft px-3 py-0.5 text-[11px] font-semibold text-navy">
                        {item.badge}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-3xl font-extrabold uppercase leading-tight text-navy">
                      {item.project}
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-periwinkle-dark">
                      {item.event}
                    </p>

                    <p className="mt-3 text-sm leading-relaxed text-navy/85 sm:text-[15px]">
                      {item.description}
                    </p>

                    {item.workflow && (
                      <div className="mt-5 rounded-xl border border-navy/15 bg-periwinkle p-4 text-cream">
                        <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-butter">
                          Core Repair Workflow
                        </p>
                        <ol className="flex flex-wrap items-center gap-2">
                          {item.workflow.map((step, stepIdx) => (
                            <li key={step} className="flex items-center gap-2">
                              <span className="inline-flex items-center gap-1.5 rounded-full border border-cream/20 bg-periwinkle-dark px-3 py-1.5 text-xs font-medium text-cream">
                                <span className="font-display text-xs font-bold text-butter">
                                  {stepIdx + 1}
                                </span>
                                {step}
                              </span>
                              {stepIdx < item.workflow.length - 1 && (
                                <ArrowRight
                                  className="h-3.5 w-3.5 shrink-0 text-butter"
                                  aria-hidden="true"
                                />
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2 border-t border-navy/12 pt-3.5 text-xs">
                    {item.meta.map((m) => (
                      <div key={m.label}>
                        <span className="font-bold uppercase tracking-[0.12em] text-ink-muted">
                          {m.label}:{' '}
                        </span>
                        <span className="font-semibold text-navy">{m.value}</span>
                      </div>
                    ))}
                    {item.highlight && (
                      <div className="font-semibold text-periwinkle-dark">
                        {item.highlight}
                      </div>
                    )}
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
