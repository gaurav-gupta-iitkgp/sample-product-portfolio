import { useEffect } from 'react';
import { Printer, X } from 'lucide-react';
import { PORTFOLIO_EMAIL } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      className="fixed inset-0 z-50 bg-light-on-surface/50 backdrop-blur-[2px] flex items-center justify-center p-3 md:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-md w-full max-w-[820px] max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header Bar */}
        <div className="px-5 py-4 border-b border-light-outline-variant/60 bg-light-surface-container-low flex items-center justify-between gap-4 no-print">
          <div className="flex flex-col">
            <span className="font-mono text-label-sm text-light-primary">
              Formatted Portfolio Resume
            </span>
            <h2
              id="resume-modal-title"
              className="font-headline text-title-lg text-light-on-surface"
            >
              Maya Lin — Resume
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded bg-light-primary text-light-on-primary hover:bg-light-primary-container font-body text-label-lg cursor-pointer"
            >
              <Printer className="w-4 h-4" aria-hidden="true" />
              <span>Print / Save PDF</span>
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume modal"
              className="inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container cursor-pointer"
            >
              <X className="w-5 h-5" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Resume Sheet */}
        <div className="p-6 md:p-8 overflow-y-auto flex flex-col gap-6 text-light-on-surface">
          <div className="pb-4 border-b border-light-outline-variant/60 flex flex-col md:flex-row md:items-end justify-between gap-2">
            <div>
              <h3 className="font-headline text-headline-lg text-light-on-surface">Maya Lin</h3>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Associate Product Manager · Fintech Operations, SQL Analytics &amp; Applied AI
              </p>
            </div>
            <div className="font-mono text-label-sm text-light-on-surface-variant flex flex-wrap gap-3">
              <span>{PORTFOLIO_EMAIL}</span>
              <span>·</span>
              <span>San Francisco, CA</span>
            </div>
          </div>

          <section className="flex flex-col gap-3">
            <h4 className="font-mono text-label-sm text-light-secondary uppercase">Experience</h4>

            <div className="flex flex-col gap-1">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="font-body text-title-md text-light-on-surface">
                  Product &amp; Fintech Operations Specialist — Northstar Pay
                </strong>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  2024 – Present · San Francisco
                </span>
              </div>
              <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant space-y-1">
                <li>
                  Led 0-to-1 UPI/ACH payout reconciliation engine across 1,200+ SMB merchants,
                  cutting nightly close time by 62% (45m → 17m) with 98.1% deterministic match rate.
                </li>
                <li>
                  Built and piloted a schema-bound SQL-to-Chart AI copilot with an AST read-only
                  linter (94% golden-set eval pass rate), cutting ad-hoc Data Eng tickets by 68%.
                </li>
                <li>
                  Compressed merchant KYC onboarding SLA from 4.2 days to 18 hours (-82%) by
                  unifying Risk, Legal, and Ops into one parallel exception queue.
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-1 pt-2">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <strong className="font-body text-title-md text-light-on-surface">
                  Product Management Intern — LedgerFlow Checkout
                </strong>
                <span className="font-mono text-label-sm text-light-on-surface-variant">
                  Summer 2023 · Remote
                </span>
              </div>
              <ul className="list-disc pl-5 font-body text-body-md text-light-on-surface-variant space-y-1">
                <li>
                  Analyzed 180K checkout sessions in SQL to isolate a 45% Step 3 fee drop-off cliff;
                  launched Step 1 landed-cost transparency A/B test (+14.2% conversion, flat AOV).
                </li>
              </ul>
            </div>
          </section>

          <section className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/40">
            <h4 className="font-mono text-label-sm text-light-secondary uppercase">Education</h4>
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <strong className="font-body text-title-md text-light-on-surface">
                B.S. in Computer Science &amp; Economics — UC Berkeley
              </strong>
              <span className="font-mono text-label-sm text-light-on-surface-variant">
                Class of 2024
              </span>
            </div>
          </section>

          <section className="flex flex-col gap-2 pt-2 border-t border-light-outline-variant/40">
            <h4 className="font-mono text-label-sm text-light-secondary uppercase">
              Technical &amp; Product Toolkit
            </h4>
            <p className="font-body text-body-md text-light-on-surface-variant">
              SQL (PostgreSQL / BigQuery), TypeScript, React, Python, A/B Experimentation, LLM
              Golden-Set Evals, Figma, Jira, Amplitude, Stripe &amp; UPI/ACH Payment Rails.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
