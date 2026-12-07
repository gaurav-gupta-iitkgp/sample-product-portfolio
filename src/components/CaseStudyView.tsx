import { ArrowLeft, ArrowRight, ExternalLink, PlayCircle } from 'lucide-react';
import { PORTFOLIO_PROJECTS, PortfolioProject, ProjectId } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface CaseStudyViewProps {
  project: PortfolioProject;
  onBackToWork: () => void;
  onSelectCaseStudy: (id: ProjectId) => void;
  onOpenPrototype: (id: ProjectId) => void;
  onOpenLoom: (id: ProjectId) => void;
}

export function CaseStudyView({
  project,
  onBackToWork,
  onSelectCaseStudy,
  onOpenPrototype,
  onOpenLoom,
}: CaseStudyViewProps) {
  const { caseStudy } = project;
  const currentIndex = PORTFOLIO_PROJECTS.findIndex((p) => p.id === project.id);
  const nextProject = PORTFOLIO_PROJECTS[(currentIndex + 1) % PORTFOLIO_PROJECTS.length];

  return (
    <main
      id="top"
      className="flex-1 w-full max-w-[1160px] mx-auto px-5 py-6 md:px-6 md:py-12 flex flex-col gap-8 md:gap-14"
    >
      {/* Contextual Back Link + Story Bank Tags */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToWork}
          className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>Back to Selected Work</span>
        </button>

        <div className="hidden md:flex flex-wrap items-center gap-2">
          {caseStudy.storyBankTags.map((tag, idx) => (
            <span
              key={tag}
              className={`px-3 py-1 rounded-full bg-light-surface-container font-mono text-label-sm whitespace-nowrap ${
                idx === 0 ? 'text-light-secondary' : 'text-light-on-surface-variant'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Top Block: BLUF & 1-Sentence Pitch */}
      <section
        aria-labelledby="case-study-title"
        className="flex flex-col gap-4 md:gap-8 pb-6 md:pb-10 border-b border-light-outline-variant/60"
      >
        <div className="flex flex-wrap md:hidden items-center gap-2">
          {caseStudy.mobileTags.map((tag, idx) => (
            <span
              key={tag}
              className={`px-2.5 py-0.5 rounded-full bg-light-surface-container font-mono text-label-sm whitespace-nowrap ${
                idx === 0 ? 'text-light-secondary' : 'text-light-on-surface-variant'
              }`}
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="flex flex-col gap-3 md:gap-4 max-w-4xl">
          <span className="hidden md:inline font-mono text-label-sm text-light-primary uppercase">
            {caseStudy.blufKicker}
          </span>
          <h1
            id="case-study-title"
            className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
          >
            {caseStudy.title}
          </h1>
          <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
            <span className="md:hidden">{caseStudy.mobileSummary}</span>
            <span className="hidden md:inline">{caseStudy.summary}</span>
          </p>
        </div>

        {/* BLUF Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 md:gap-6 items-stretch">
          <div className="lg:col-span-8 bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col justify-between gap-2 md:gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              The 1-Sentence Pitch
            </span>
            <p className="font-body md:font-headline text-body-md md:text-headline-md text-light-on-surface text-pretty">
              <span className="md:hidden">{caseStudy.mobilePitch}</span>
              <span className="hidden md:inline">{caseStudy.pitch}</span>
            </p>
          </div>

          <div className="lg:col-span-4 bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col justify-between gap-3 md:gap-4">
            {/* Desktop Role & Scope */}
            <div className="hidden md:flex flex-col gap-3">
              <div>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Role &amp; Scope
                </span>
                <p className="font-body text-title-md text-light-on-surface">
                  {caseStudy.roleAndScope}
                </p>
              </div>
              <div>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Timeline &amp; Team
                </span>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  {caseStudy.timelineAndTeam}
                </p>
              </div>
            </div>

            {/* Mobile Role & Scope */}
            <div className="flex md:hidden flex-col gap-2">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-label-sm text-light-on-surface-variant">Role</span>
                <span className="font-body text-label-lg text-light-on-surface">
                  {caseStudy.roleShort}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-label-sm text-light-on-surface-variant">Scope</span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  {caseStudy.scopeShort}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-5 md:gap-3 pt-2 md:pt-3 border-t border-light-outline-variant/50">
              <button
                type="button"
                onClick={() => onOpenPrototype(project.id)}
                className="inline-flex items-center gap-1 font-body text-label-lg text-light-primary hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>Live Prototype</span>
                <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onOpenLoom(project.id)}
                className="inline-flex items-center gap-1 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap cursor-pointer"
              >
                <span>90s Loom</span>
                <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Section 1: The Stakes & User Problem (Scene 1) */}
      <section
        aria-labelledby="sec1-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
      >
        <div className="lg:col-span-4 flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-label-sm text-light-secondary">Scene 01</span>
          <h2
            id="sec1-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            The Stakes &amp; User Problem
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-5">
          <div className="bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col gap-3 md:gap-4">
            <div>
              <h3 className="hidden md:block font-body text-title-md text-light-on-surface mb-1">
                Why It Mattered
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="md:hidden text-light-on-surface">Why It Mattered: </strong>
                <span className="md:hidden">{caseStudy.scene1.whyItMatteredMobile}</span>
                <span className="hidden md:inline">{caseStudy.scene1.whyItMattered}</span>
              </p>
            </div>

            <div className="md:pt-3 md:border-t md:border-light-outline-variant/50">
              <h3 className="hidden md:block font-body text-title-md text-light-on-surface mb-1">
                Specific User Segment
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="md:hidden text-light-on-surface">User Segment: </strong>
                <span className="md:hidden">{caseStudy.scene1.userSegmentMobile}</span>
                <span className="hidden md:inline">{caseStudy.scene1.userSegment}</span>
              </p>
            </div>

            <div className="md:pt-3 md:border-t md:border-light-outline-variant/50">
              <h3 className="hidden md:block font-body text-title-md text-light-on-surface mb-1">
                Status Quo Workaround
              </h3>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="md:hidden text-light-on-surface">Workaround: </strong>
                <span className="md:hidden">{caseStudy.scene1.workaroundMobile}</span>
                <span className="hidden md:inline">{caseStudy.scene1.workaround}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Section 2: Key Decisions & Trade-offs (Scene 2) */}
      <section
        aria-labelledby="sec2-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start pt-6 md:pt-8 border-t border-light-outline-variant/60"
      >
        <div className="lg:col-span-4 flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-label-sm text-light-secondary">
            Scene 02 · Most Important
          </span>
          <h2
            id="sec2-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Key Decisions &amp; Trade-offs
          </h2>
        </div>

        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-stretch">
          {caseStudy.decisions.map((decision) => (
            <article
              key={decision.index}
              className="bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col gap-2 md:gap-4 h-full"
            >
              <span className="font-mono text-label-sm text-light-primary">{decision.index}</span>
              <h3 className="font-headline text-headline-md text-light-on-surface">
                {decision.title}
              </h3>
              <div className="flex flex-col gap-2 md:gap-3">
                <p className="hidden md:block font-body text-body-md text-light-on-surface-variant text-pretty">
                  <strong className="text-light-on-surface">Chose &amp; Why:</strong>{' '}
                  {decision.choseWhy}
                </p>
                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  <strong className="text-light-on-surface">Said No To:</strong>{' '}
                  {decision.saidNoTo}
                </p>
                <p className="hidden md:block font-body text-body-md text-light-on-surface-variant text-pretty">
                  <strong className="text-light-on-surface">Counter-argument:</strong>{' '}
                  {decision.counterArgument}
                </p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Prototype & Execution (Scene 3) */}
      <section
        aria-labelledby="sec3-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start pt-6 md:pt-8 border-t border-light-outline-variant/60"
      >
        <div className="lg:col-span-4 flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-label-sm text-light-secondary">Scene 03</span>
          <h2
            id="sec3-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Prototype &amp; Execution
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6">
          <div className="bg-light-surface-container-low rounded-md p-3 md:p-5 flex flex-col gap-3 md:gap-4">
            <button
              type="button"
              onClick={() => onOpenPrototype(project.id)}
              className="bg-light-surface-container-lowest rounded p-1.5 md:p-2 border border-light-outline-variant/40 text-left group overflow-hidden cursor-pointer"
              aria-label={`Open interactive prototype for ${project.cardTitle}`}
            >
              <ResilientImage
                src={project.imageSrc}
                alt={project.imageAlt}
                fallbackTitle={project.cardTitle}
                className="w-full aspect-video object-cover rounded-sm group-hover:scale-[1.01] transition-transform duration-200"
              />
            </button>

            <div className="hidden md:grid grid-cols-3 gap-4 pt-2">
              {caseStudy.executionSteps.map((step) => (
                <div key={step.label}>
                  <span className="font-mono text-label-sm text-light-primary">{step.label}</span>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <p className="md:hidden font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong className="text-light-on-surface">Influence Without Authority:</strong>{' '}
              {caseStudy.challengeMobile}
            </p>
          </div>

          <div className="hidden md:flex bg-light-surface-container-low rounded-md p-6 flex-col gap-3">
            <h3 className="font-body text-title-md text-light-on-surface">
              {caseStudy.challengeTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              {caseStudy.challengeBody}
            </p>
          </div>
        </div>
      </section>

      {/* Section 4: Metrics, Guardrails & AI Production ("Close the Doors") */}
      <section
        aria-labelledby="sec4-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start pt-6 md:pt-8 border-t border-light-outline-variant/60"
      >
        <div className="lg:col-span-4 flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-label-sm text-light-secondary">Close the Doors</span>
          <h2
            id="sec4-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            <span className="md:hidden">Metrics &amp; AI Production</span>
            <span className="hidden md:inline">Metrics, Guardrails &amp; AI Production</span>
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-6">
          {/* Mobile Compact Summary */}
          <div className="md:hidden bg-light-surface-container-low rounded-md p-4 flex flex-col gap-3">
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong className="text-light-on-surface">North Star:</strong>{' '}
              {caseStudy.metricsGuardrails.northStarMobile}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong className="text-light-on-surface">Rollback Trigger:</strong>{' '}
              {caseStudy.metricsGuardrails.rollbackMobile}
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong className="text-light-on-surface">Rollout:</strong>{' '}
              {caseStudy.metricsGuardrails.rolloutMobile}
            </p>
          </div>

          {/* Desktop 2-Column + Production Thinking */}
          <div className="hidden md:grid grid-cols-2 gap-6">
            <div className="bg-light-surface-container-low rounded-md p-6 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-secondary">Success Metrics</span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface">North Star:</strong>{' '}
                {caseStudy.metricsGuardrails.northStar}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface">Tracking:</strong>{' '}
                {caseStudy.metricsGuardrails.tracking}
              </p>
            </div>

            <div className="bg-light-surface-container-low rounded-md p-6 flex flex-col gap-3">
              <span className="font-mono text-label-sm text-light-primary">
                Guardrails &amp; Reversal
              </span>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface">Guardrail:</strong>{' '}
                {caseStudy.metricsGuardrails.guardrail}
              </p>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <strong className="text-light-on-surface">Rollback Trigger:</strong>{' '}
                {caseStudy.metricsGuardrails.rollbackTrigger}
              </p>
            </div>
          </div>

          <div className="hidden md:flex bg-light-surface-container-low rounded-md p-6 flex-col gap-4">
            <span className="font-mono text-label-sm text-light-secondary">
              {caseStudy.metricsGuardrails.productionBlockLabel}
            </span>
            <div className="grid grid-cols-3 gap-5">
              {caseStudy.metricsGuardrails.productionPillars.map((pillar) => (
                <div key={pillar.title} className="flex flex-col gap-1.5">
                  <h3 className="font-body text-title-md text-light-on-surface">{pillar.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {pillar.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Impact & Transferable Insight */}
      <section
        aria-labelledby="sec5-heading"
        className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start pt-6 md:pt-8 border-t border-light-outline-variant/60"
      >
        <div className="lg:col-span-4 flex flex-col gap-1 md:gap-2">
          <span className="font-mono text-label-sm text-light-secondary">Closing</span>
          <h2
            id="sec5-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-md text-light-on-surface"
          >
            Impact &amp; Insight
          </h2>
        </div>

        <div className="lg:col-span-8 flex flex-col gap-4 md:gap-6">
          <div className="grid grid-cols-3 gap-2.5 md:gap-4">
            {caseStudy.kpis.map((kpi, idx) => {
              const toneClass =
                kpi.tone === 'primary'
                  ? 'text-light-primary'
                  : kpi.tone === 'secondary'
                    ? 'text-light-secondary'
                    : 'text-light-on-surface';

              return (
                <div
                  key={kpi.label}
                  className="bg-light-surface-container-low rounded-md p-3 md:p-5 flex flex-col gap-0.5 md:gap-1"
                >
                  <span
                    className={`font-headline text-headline-md md:text-headline-lg tabular-nums ${toneClass}`}
                  >
                    {kpi.value}
                  </span>
                  <span className="md:hidden font-mono text-label-sm text-light-on-surface-variant">
                    {caseStudy.mobileKpiLabels[idx]}
                  </span>
                  <span className="hidden md:inline font-body text-body-md text-light-on-surface-variant">
                    {kpi.label}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col gap-2">
            <h3 className="hidden md:block font-body text-title-md text-light-on-surface">
              {caseStudy.insightTitle}
            </h3>
            <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
              <strong className="md:hidden text-light-on-surface">Key Takeaway: </strong>
              <span className="md:hidden">{caseStudy.insightMobile}</span>
              <span className="hidden md:inline">{caseStudy.insightBody}</span>
            </p>
          </div>
        </div>
      </section>

      {/* Next Case Study Footer Navigation */}
      <div className="pt-6 border-t border-light-outline-variant/60 flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackToWork}
          className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>All Flagship Case Studies</span>
        </button>

        <button
          type="button"
          onClick={() => onSelectCaseStudy(nextProject.id)}
          className="inline-flex items-center gap-2 font-body text-label-lg text-light-primary hover:underline cursor-pointer text-right"
        >
          <span>Next: {nextProject.mobileCardTitle}</span>
          <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
        </button>
      </div>
    </main>
  );
}
