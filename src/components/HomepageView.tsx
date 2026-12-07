import { ArrowDown, ArrowRight, CheckCircle2, ExternalLink, FileText } from 'lucide-react';
import { PHILOSOPHY_PILLARS, PORTFOLIO_PROJECTS, ProjectId } from '../data/portfolioData';
import { ResilientImage } from './ResilientImage';

interface HomepageViewProps {
  onSelectCaseStudy: (id: ProjectId) => void;
  onOpenPrototype: (id: ProjectId) => void;
  onOpenResume: () => void;
}

export function HomepageView({
  onSelectCaseStudy,
  onOpenPrototype,
  onOpenResume,
}: HomepageViewProps) {
  const featuredProject = PORTFOLIO_PROJECTS[0];
  const secondaryProjects = PORTFOLIO_PROJECTS.slice(1);

  const scrollToWork = () => {
    const el = document.getElementById('selected-work');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <main
      id="top"
      className="flex-1 w-full max-w-[1160px] mx-auto px-5 py-8 md:px-6 md:py-16 flex flex-col gap-10 md:gap-16"
    >
      {/* Hero Section (BLUF) */}
      <section aria-labelledby="hero-heading" className="flex flex-col gap-4 md:gap-6 max-w-4xl">
        <div className="flex items-center gap-3">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 md:py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
            <CheckCircle2 className="w-3.5 h-3.5 md:w-4 md:h-4 shrink-0" aria-hidden="true" />
            <span className="font-mono text-label-sm whitespace-nowrap">
              <span className="md:hidden">Targeting APM / PM Roles</span>
              <span className="hidden md:inline">Targeting APM / Early-Career PM Roles</span>
            </span>
          </span>
        </div>

        <h1
          id="hero-heading"
          className="font-headline text-display-lg-mobile md:text-display-lg text-light-on-surface text-balance"
        >
          APM turning messy ops into shipped software.
        </h1>

        <p className="font-body text-body-md md:text-body-lg text-light-on-surface-variant text-pretty max-w-3xl">
          <span className="md:hidden">
            Ex-Fintech Ops &amp; CS grad pairing SQL analytics, merchant empathy, and rapid AI
            prototyping to ship 0-to-1 tools with measurable impact.
          </span>
          <span className="hidden md:inline">
            Ex-Fintech Operations &amp; CS grad operating at the intersection of SQL analytics,
            merchant empathy, and rapid AI prototyping. Owned 0-to-1 launches, pricing experiments,
            and cross-functional SLA overhauls with measurable business impact.
          </span>
        </p>

        {/* Desktop CTAs */}
        <div className="hidden md:flex flex-wrap items-center gap-4 pt-2">
          <button
            type="button"
            onClick={scrollToWork}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="font-body text-label-lg whitespace-nowrap">View Case Studies</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => onOpenPrototype('ai-sql-copilot')}
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <span className="font-body text-label-lg whitespace-nowrap">Try Live Prototypes</span>
          </button>

          <button
            type="button"
            onClick={onOpenResume}
            className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            <FileText className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            <span className="font-body text-label-lg whitespace-nowrap">Resume (PDF)</span>
          </button>
        </div>

        {/* Mobile CTAs */}
        <div className="flex md:hidden flex-col gap-3 pt-1">
          <button
            type="button"
            onClick={scrollToWork}
            className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 cursor-pointer"
          >
            <span className="font-body text-label-lg whitespace-nowrap">View Case Studies</span>
            <ArrowDown className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>

          <div className="grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onOpenPrototype('ai-sql-copilot')}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
            >
              <span className="font-body text-label-lg whitespace-nowrap">Prototypes</span>
            </button>

            <button
              type="button"
              onClick={onOpenResume}
              className="inline-flex items-center justify-center gap-1.5 px-3 py-2.5 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container-low transition-colors duration-150 cursor-pointer"
            >
              <FileText className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
              <span className="font-body text-label-lg whitespace-nowrap">Resume</span>
            </button>
          </div>
        </div>
      </section>

      {/* Selected Work Grid (Asymmetric Showcase: 1 Featured 0-to-1 + 3-Column Secondary Grid) */}
      <section
        id="selected-work"
        aria-labelledby="work-heading"
        className="flex flex-col gap-5 md:gap-8 pt-6 md:pt-4 border-t border-light-outline-variant/60 scroll-mt-20"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="work-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
          >
            Selected Work
          </h2>
          <span className="font-mono text-label-sm text-light-on-surface-variant whitespace-nowrap">
            <span className="md:hidden">4 Flagships</span>
            <span className="hidden md:inline">4 Flagship Builds · Outcome-First</span>
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6 items-stretch">
          {/* Featured Project 1: 0-to-1 Launch (Full Width 12-Col on lg) */}
          <article className="lg:col-span-12 bg-light-surface-container-low rounded-md p-4 md:p-6 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-center">
            <button
              type="button"
              onClick={() => onSelectCaseStudy(featuredProject.id)}
              className="lg:col-span-6 bg-light-surface-container-lowest rounded p-1.5 md:p-2 border border-light-outline-variant/40 text-left group overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
              aria-label={`Read case study: ${featuredProject.cardTitle}`}
            >
              <ResilientImage
                src={featuredProject.imageSrc}
                alt={featuredProject.imageAlt}
                fallbackTitle={featuredProject.cardTitle}
                className="w-full aspect-video object-cover rounded-sm group-hover:scale-[1.015] transition-transform duration-200"
              />
            </button>

            <div className="lg:col-span-6 flex flex-col justify-between gap-4 md:gap-5">
              <div className="flex flex-col gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 md:px-3 py-1 rounded-full bg-light-surface-container text-light-secondary font-mono text-label-sm whitespace-nowrap">
                    {featuredProject.cardTags[0]}
                  </span>
                  <span className="hidden md:inline-block px-3 py-1 rounded-full bg-light-surface-container text-light-on-surface-variant font-mono text-label-sm whitespace-nowrap">
                    {featuredProject.cardTags[1]}
                  </span>
                  <span className="font-mono text-label-sm text-light-primary tabular-nums ml-auto whitespace-nowrap">
                    {featuredProject.metricBadge}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(featuredProject.id)}
                    className="text-left hover:text-light-primary transition-colors duration-150 cursor-pointer"
                  >
                    <span className="md:hidden">{featuredProject.mobileCardTitle}</span>
                    <span className="hidden md:inline">{featuredProject.cardTitle}</span>
                  </button>
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  <span className="md:hidden">{featuredProject.mobileHypothesis}</span>
                  <span className="hidden md:inline">{featuredProject.hypothesis}</span>
                </p>
              </div>

              <footer className="flex flex-wrap items-center gap-5 md:gap-6 pt-2 md:pt-3 border-t border-light-outline-variant/50">
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(featuredProject.id)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-primary hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPrototype(featuredProject.id)}
                  className="inline-flex items-center gap-1.5 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>{featuredProject.ctaSecondaryLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </div>
          </article>

          {/* Secondary Projects 2, 3, 4 (4-Col each on lg) */}
          {secondaryProjects.map((project) => (
            <article
              key={project.id}
              id={project.id === 'ai-sql-copilot' ? 'live-prototypes' : undefined}
              className="lg:col-span-4 bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col justify-between gap-4 md:gap-5 h-full"
            >
              <div className="flex flex-col gap-4">
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(project.id)}
                  className="bg-light-surface-container-lowest rounded p-1.5 border border-light-outline-variant/40 text-left group overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
                  aria-label={`Read case study: ${project.cardTitle}`}
                >
                  <ResilientImage
                    src={project.imageSrc}
                    alt={project.imageAlt}
                    fallbackTitle={project.cardTitle}
                    className="w-full aspect-video object-cover rounded-sm group-hover:scale-[1.015] transition-transform duration-200"
                  />
                </button>

                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-2.5 py-1 rounded-full bg-light-surface-container text-light-secondary font-mono text-label-sm whitespace-nowrap">
                    <span className="md:hidden">{project.mobileTag}</span>
                    <span className="hidden md:inline">{project.cardTags[0]}</span>
                  </span>
                  <span className="font-mono text-label-sm text-light-primary tabular-nums ml-auto whitespace-nowrap">
                    {project.metricBadge}
                  </span>
                </div>

                <h3 className="font-headline text-headline-md text-light-on-surface text-balance">
                  <button
                    type="button"
                    onClick={() => onSelectCaseStudy(project.id)}
                    className="text-left hover:text-light-primary transition-colors duration-150 cursor-pointer"
                  >
                    {project.cardTitle}
                  </button>
                </h3>

                <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                  <span className="md:hidden">{project.mobileHypothesis}</span>
                  <span className="hidden md:inline">{project.hypothesis}</span>
                </p>
              </div>

              <footer className="flex flex-wrap items-center gap-5 md:gap-4 pt-2 md:pt-3 border-t border-light-outline-variant/50">
                <button
                  type="button"
                  onClick={() => onSelectCaseStudy(project.id)}
                  className="inline-flex items-center gap-1 font-body text-label-lg text-light-primary hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onOpenPrototype(project.id)}
                  className="inline-flex items-center gap-1 font-body text-label-lg text-light-secondary hover:underline whitespace-nowrap cursor-pointer"
                >
                  <span>{project.ctaSecondaryLabel}</span>
                  <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                </button>
              </footer>
            </article>
          ))}
        </div>
      </section>

      {/* Product Philosophy ("Genuine POV" Section — 3 Bullets) */}
      <section
        id="philosophy"
        aria-labelledby="pov-heading"
        className="flex flex-col gap-5 md:gap-8 pt-6 md:pt-4 border-t border-light-outline-variant/60 scroll-mt-20"
      >
        <div className="flex items-baseline justify-between gap-4">
          <h2
            id="pov-heading"
            className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-surface"
          >
            How I Build
          </h2>
          <span className="hidden md:inline font-mono text-label-sm text-light-on-surface-variant">
            Product Philosophy
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6 items-stretch">
          {PHILOSOPHY_PILLARS.map((pillar) => (
            <article
              key={pillar.index}
              className="bg-light-surface-container-low rounded-md p-4 md:p-6 flex flex-col gap-2 md:gap-3 h-full"
            >
              <header className="flex flex-col gap-1">
                <span className="font-mono text-label-sm text-light-secondary">{pillar.index}</span>
                <h3 className="font-headline text-headline-md text-light-on-surface">
                  {pillar.title}
                </h3>
              </header>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                <span className="md:hidden">{pillar.mobileBody}</span>
                <span className="hidden md:inline">{pillar.body}</span>
              </p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
