import { useEffect, useState } from 'react';
import { Check, Copy, Pause, Play, X } from 'lucide-react';
import { PORTFOLIO_EMAIL, PortfolioProject } from '../data/portfolioData';

interface LoomModalProps {
  project: PortfolioProject | null;
  onClose: () => void;
}

export function LoomModal({ project, onClose }: LoomModalProps) {
  const [activeChapterIdx, setActiveChapterIdx] = useState(0);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setActiveChapterIdx(0);
    setPlaying(false);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [project, onClose]);

  useEffect(() => {
    if (!playing || !project) return;
    const timer = window.setInterval(() => {
      setActiveChapterIdx((prev) => {
        if (prev + 1 >= project.caseStudy.loomChapters.length) {
          setPlaying(false);
          return prev;
        }
        return prev + 1;
      });
    }, 3500);
    return () => window.clearInterval(timer);
  }, [playing, project]);

  if (!project) return null;

  const chapters = project.caseStudy.loomChapters;
  const activeChapter = chapters[activeChapterIdx] || chapters[0];
  const progressPct = ((activeChapterIdx + 1) / chapters.length) * 100;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="loom-modal-title"
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-3 md:p-6 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-md w-full max-w-[760px] flex flex-col overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-light-outline-variant/60 bg-light-surface-container-low flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-mono text-label-sm text-light-secondary">
              90-Second Chaptered Walkthrough
            </span>
            <h2
              id="loom-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              {project.mobileCardTitle}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close walkthrough modal"
            className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <div className="bg-light-inverse-surface text-light-inverse-on-surface rounded-md p-5 flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-label-sm text-light-inverse-primary">
                Chapter {activeChapterIdx + 1} of {chapters.length} · {activeChapter.time}
              </span>
              <button
                type="button"
                onClick={() => setPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg cursor-pointer"
              >
                {playing ? (
                  <>
                    <Pause className="w-4 h-4" aria-hidden="true" />
                    <span>Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" aria-hidden="true" />
                    <span>Play Walkthrough</span>
                  </>
                )}
              </button>
            </div>

            <div className="flex flex-col gap-1.5">
              <h3 className="font-headline text-headline-md text-light-inverse-on-surface">
                {activeChapter.title}
              </h3>
              <p className="font-body text-body-md text-light-inverse-on-surface/85">
                {activeChapter.summary}
              </p>
            </div>

            <div className="w-full h-1.5 rounded-full bg-light-outline/40 overflow-hidden">
              <div
                style={{ width: `${progressPct}%` }}
                className="h-full bg-light-inverse-primary transition-all duration-300"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {chapters.map((ch, idx) => (
              <button
                key={ch.time}
                type="button"
                onClick={() => {
                  setActiveChapterIdx(idx);
                  setPlaying(false);
                }}
                className={`p-3 rounded text-left border transition-colors cursor-pointer ${
                  idx === activeChapterIdx
                    ? 'bg-light-surface-container-low border-light-primary'
                    : 'bg-light-surface-container-lowest border-light-outline-variant/50 hover:bg-light-surface-container-low'
                }`}
              >
                <span className="font-mono text-label-sm text-light-primary">{ch.time}</span>
                <p className="font-body text-label-lg text-light-on-surface">{ch.title}</p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

interface ProfileModalProps {
  platform: 'linkedin' | 'github' | null;
  onClose: () => void;
}

export function ProfileModal({ platform, onClose }: ProfileModalProps) {
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setCopiedUrl(false);
  }, [platform]);

  useEffect(() => {
    if (!platform) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [platform, onClose]);

  if (!platform) return null;

  const isLinkedIn = platform === 'linkedin';
  const handleUrl = isLinkedIn
    ? 'https://linkedin.com/in/mayalin-pm'
    : 'https://github.com/mayalin-pm';

  const handleCopy = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(handleUrl).catch(() => {});
    }
    setCopiedUrl(true);
    window.setTimeout(() => setCopiedUrl(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-4 no-print"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface border border-light-outline-variant rounded-md w-full max-w-[480px] overflow-hidden shadow-xl">
        <div className="px-5 py-4 border-b border-light-outline-variant/60 bg-light-surface-container-low flex items-center justify-between gap-4">
          <h2 id="profile-modal-title" className="font-headline text-title-lg text-light-on-surface">
            Maya Lin · {isLinkedIn ? 'LinkedIn' : 'GitHub'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile dialog"
            className="inline-flex items-center justify-center w-9 h-9 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 flex flex-col gap-4">
          <p className="font-body text-body-md text-light-on-surface-variant">
            {isLinkedIn
              ? 'Targeting Associate Product Manager & Early-Career PM roles across Fintech, Developer Tools, and Applied AI (San Francisco or Remote).'
              : 'Public prototypes including the AST SQL-to-Chart Validator, deterministic UTR reconciliation matcher, and 50-query golden eval harness.'}
          </p>

          <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant/60 flex items-center justify-between gap-2">
            <span className="font-mono text-label-sm text-light-on-surface truncate">
              {handleUrl}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded bg-light-primary text-light-on-primary font-body text-label-lg whitespace-nowrap shrink-0 cursor-pointer"
            >
              {copiedUrl ? (
                <>
                  <Check className="w-4 h-4" aria-hidden="true" />
                  <span>Copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" aria-hidden="true" />
                  <span>Copy Link</span>
                </>
              )}
            </button>
          </div>

          <p className="font-mono text-label-sm text-light-on-surface-variant">
            Direct email: {PORTFOLIO_EMAIL}
          </p>
        </div>
      </div>
    </div>
  );
}
