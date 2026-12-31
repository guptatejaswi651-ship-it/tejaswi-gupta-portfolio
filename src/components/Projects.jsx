import { ArrowRight, ArrowUpRight, CheckCircle2, MessageSquareText } from 'lucide-react'
import { FEATURED_PROJECTS } from '../data/portfolio'
import { Reveal } from './Reveal'
import { GithubIcon } from './SocialIcons'

function ProjectMedia({ project }) {
  if (project.image) {
    return (
      <div className="overflow-hidden rounded-2xl border border-navy/20 bg-navy/95">
        <div className="flex items-center justify-between gap-2 border-b border-cream/10 bg-navy px-3.5 py-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full bg-butter/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-periwinkle/80" />
            <span className="h-2.5 w-2.5 rounded-full bg-cream/35" />
          </div>
          <span className="truncate font-mono text-[11px] text-cream/70">
            {project.previewDomain}
          </span>
        </div>
        <div className="aspect-[16/10] w-full overflow-hidden">
          <img
            src={project.image}
            alt={project.imageAlt}
            className="h-full w-full object-cover object-top"
            loading="lazy"
          />
        </div>
      </div>
    )
  }

  return (
    <div className="flex h-full flex-col justify-between rounded-2xl border border-navy/20 bg-butter-soft p-5 text-navy">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-navy/15 pb-3">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-periwinkle-dark">
            <MessageSquareText className="h-3.5 w-3.5" />
            Quick Update Workflow
          </span>
          <span className="rounded-full border border-navy/15 bg-cream px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-navy/75">
            No live deployment yet
          </span>
        </div>

        <div className="mt-4 rounded-xl border border-navy/15 bg-cream px-3.5 py-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-ink-muted">
            Sample Prompt from Repository
          </p>
          <p className="mt-1 text-sm font-medium text-navy">
            &ldquo;{project.workflowPreview.prompt}&rdquo;
          </p>
        </div>

        <ol className="mt-4 space-y-2">
          {project.workflowPreview.steps.map((step, idx) => (
            <li
              key={step}
              className="flex items-center gap-2.5 rounded-xl border border-navy/10 bg-cream/75 px-3 py-2 text-xs font-medium text-navy sm:text-[13px]"
            >
              <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md bg-periwinkle font-display text-xs font-bold text-butter">
                {idx + 1}
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </div>

      <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] font-medium text-ink-muted">
        <CheckCircle2 className="h-3.5 w-3.5 text-periwinkle-dark" />
        Preview illustrates documented workflow (simulated demo in repo).
      </p>
    </div>
  )
}

export function Projects() {
  return (
    <section
      id="projects"
      className="scroll-mt-20 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
      aria-labelledby="projects-heading"
    >
      <div className="mx-auto max-w-6xl overflow-hidden rounded-[28px] border border-navy/20 bg-periwinkle px-5 py-8 text-cream editorial-card-shadow sm:px-8 sm:py-11 lg:px-10 lg:py-12">
        <Reveal className="flex flex-col gap-3 border-b border-cream/20 pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-butter">
              03 · Selected Work
            </p>
            <h2
              id="projects-heading"
              className="mt-1 font-display text-5xl font-extrabold uppercase leading-[0.9] text-cream sm:text-6xl"
            >
              Featured Projects
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-cream/85 sm:text-right">
            Three builds across AI research, requirement clarity, and classroom
            workflows — with honest roles and verified links.
          </p>
        </Reveal>

        <div className="mt-8 space-y-6 sm:space-y-8">
          {FEATURED_PROJECTS.map((project, idx) => {
            const reverse = idx % 2 === 1
            return (
              <Reveal key={project.id} delay={idx * 60}>
                <article className="grid gap-6 rounded-[24px] border border-navy/20 bg-cream p-5 text-navy editorial-card-shadow sm:p-7 lg:grid-cols-12 lg:items-center lg:gap-8">
                  <div
                    className={`lg:col-span-6 ${reverse ? 'lg:order-2' : 'lg:order-1'}`}
                  >
                    <ProjectMedia project={project} />
                  </div>

                  <div
                    className={`lg:col-span-6 ${reverse ? 'lg:order-1' : 'lg:order-2'}`}
                  >
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-display text-2xl font-extrabold text-periwinkle">
                        {project.index}
                      </span>
                      <span className="rounded-full border border-navy/15 bg-butter px-3 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-navy">
                        {project.participationLabel}
                      </span>
                    </div>

                    <h3 className="mt-2 font-display text-4xl font-extrabold uppercase leading-none text-navy sm:text-5xl">
                      {project.title}
                    </h3>
                    <p className="mt-1.5 text-sm font-semibold text-periwinkle-dark">
                      {project.tagline}
                    </p>

                    <p className="mt-4 text-[15px] leading-relaxed text-navy/85">
                      {project.description}
                    </p>

                    {project.usp && (
                      <div className="mt-4 rounded-xl border border-navy/15 bg-butter-soft px-3.5 py-2.5">
                        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-periwinkle-dark">
                          Core USP
                        </span>
                        <p className="mt-0.5 text-sm font-semibold text-navy">
                          {project.usp}
                        </p>
                      </div>
                    )}

                    <dl className="mt-4 grid gap-2 border-t border-navy/12 pt-4 text-sm sm:grid-cols-2">
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                          Contribution
                        </dt>
                        <dd className="mt-0.5 font-medium text-navy">
                          {project.contribution}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[10px] font-bold uppercase tracking-[0.14em] text-ink-muted">
                          {project.liveUrl ? 'Recognition' : 'Competition'}
                        </dt>
                        <dd className="mt-0.5 font-medium text-navy">
                          {project.achievement}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-6 flex flex-wrap items-center gap-3">
                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-navy bg-navy px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:bg-periwinkle-dark hover:border-periwinkle-dark"
                        >
                          Live Demo
                          <ArrowUpRight className="h-4 w-4" />
                        </a>
                      )}

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full border border-navy/30 bg-butter-soft px-5 py-2.5 text-sm font-semibold text-navy transition-all hover:-translate-y-0.5 hover:border-navy hover:bg-butter"
                      >
                        <GithubIcon className="h-4 w-4" />
                        GitHub
                        <ArrowRight className="h-3.5 w-3.5" />
                      </a>

                      {!project.liveUrl && (
                        <span className="text-xs font-medium text-ink-muted">
                          No live demo currently available
                        </span>
                      )}
                    </div>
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
