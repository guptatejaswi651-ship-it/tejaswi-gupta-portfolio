import { GraduationCap } from 'lucide-react'
import portrait from '../assets/tejaswi.jpg'
import { PROFILE } from '../data/portfolio'
import { Reveal } from './Reveal'

export function About() {
  return (
    <section
      id="about"
      className="scroll-mt-20 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      aria-labelledby="about-heading"
    >
      <Reveal className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-navy/20 bg-periwinkle text-cream editorial-card-shadow">
        <div className="grid gap-8 p-6 sm:p-9 lg:grid-cols-12 lg:items-center lg:gap-12 lg:p-12">
          <div className="lg:col-span-8">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-butter">
              01 · About Me
            </p>
            <h2
              id="about-heading"
              className="mt-1.5 font-display text-5xl font-extrabold uppercase leading-[0.92] text-cream sm:text-6xl"
            >
              Hi, I&rsquo;m Tejaswi
            </h2>

            <div className="mt-5 space-y-4 text-base leading-relaxed text-cream/92 sm:text-[17px]">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="max-w-2xl">
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-7 rounded-2xl border border-cream/20 bg-periwinkle-dark/65 p-4 sm:p-5">
              <div className="flex items-start gap-3.5">
                <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-butter text-navy">
                  <GraduationCap className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-butter">
                    Education
                  </p>
                  <p className="mt-1 text-base font-semibold text-cream">
                    {PROFILE.education.degree}
                  </p>
                  <p className="mt-0.5 text-sm text-cream/85">
                    {PROFILE.education.institution} · {PROFILE.education.period} ·{' '}
                    {PROFILE.education.year}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-start lg:col-span-4 lg:items-center">
            <figure className="relative flex w-fit flex-col items-center">
              <div className="w-fit overflow-hidden rounded-[22px] border-2 border-cream/85 bg-cream p-1 offset-frame">
                <img
                  src={portrait}
                  alt="Tejaswi Gupta"
                  className="block h-52 w-40 rounded-[17px] object-cover object-[50%_22%] sm:h-56 sm:w-44"
                  loading="lazy"
                />
              </div>
              <figcaption className="mt-4 flex flex-col items-center gap-0.5 text-center">
                <span className="font-script text-2xl leading-none text-butter">
                  building &amp; learning
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-cream/80">
                  2026–2030
                </span>
              </figcaption>
            </figure>
          </div>
        </div>
      </Reveal>
    </section>
  )
}
