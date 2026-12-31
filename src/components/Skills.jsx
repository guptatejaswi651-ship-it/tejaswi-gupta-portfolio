import { Code2, Cpu, GitBranch, Globe, Layout, Layers, Terminal } from 'lucide-react'
import { SKILLS } from '../data/portfolio'
import { Reveal } from './Reveal'

const SKILL_ICONS = {
  'C++': Terminal,
  HTML: Code2,
  CSS: Layout,
  JavaScript: Globe,
  'Git and GitHub': GitBranch,
  'AI-assisted development': Cpu,
  'Frontend development': Layers,
}

export function Skills() {
  return (
    <section
      id="skills"
      className="scroll-mt-20 px-4 py-8 sm:px-6 sm:py-12 lg:px-8"
      aria-labelledby="skills-heading"
    >
      <Reveal className="mx-auto max-w-6xl">
        <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-periwinkle-dark">
              02 · Skills &amp; Technologies
            </p>
            <h2
              id="skills-heading"
              className="mt-1.5 font-display text-5xl font-extrabold uppercase leading-[0.9] text-navy sm:text-6xl"
            >
              My Current Toolkit
            </h2>
            <p className="mt-4 max-w-sm text-base leading-relaxed text-ink-muted">
              An honest snapshot of the languages, tools, and workflows I use as a
              first-year CSE student while building projects and learning every week.
            </p>

            <div className="mt-6 rounded-2xl border border-navy/15 bg-butter-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-navy">
                Learning Mindset
              </p>
              <p className="mt-1.5 text-sm leading-relaxed text-navy/85">
                I focus on strengthening core fundamentals while shipping practical
                interfaces — no inflated skill ratings or buzzword padding.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-7">
            {SKILLS.map((skill, idx) => {
              const Icon = SKILL_ICONS[skill.name] || Code2
              const isHighlighted = idx === 5 || idx === 6
              return (
                <div
                  key={skill.name}
                  className={`group rounded-2xl border p-4 transition-transform duration-200 hover:-translate-y-0.5 ${
                    isHighlighted
                      ? 'border-navy/20 bg-periwinkle text-cream'
                      : 'border-navy/15 bg-butter/85 text-navy'
                  } ${idx === SKILLS.length - 1 ? 'sm:col-span-2' : ''}`}
                >
                  <div className="flex items-start gap-3.5">
                    <span
                      className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border ${
                        isHighlighted
                          ? 'border-cream/25 bg-periwinkle-dark text-butter'
                          : 'border-navy/15 bg-cream text-periwinkle-dark'
                      }`}
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <div className="min-w-0">
                      <p
                        className={`text-[10px] font-semibold uppercase tracking-[0.16em] ${
                          isHighlighted ? 'text-butter' : 'text-periwinkle-dark'
                        }`}
                      >
                        {skill.category}
                      </p>
                      <h3 className="mt-0.5 text-lg font-bold leading-snug">
                        {skill.name}
                      </h3>
                      <p
                        className={`mt-1 text-sm leading-relaxed ${
                          isHighlighted ? 'text-cream/85' : 'text-navy/75'
                        }`}
                      >
                        {skill.note}
                      </p>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </Reveal>
    </section>
  )
}
