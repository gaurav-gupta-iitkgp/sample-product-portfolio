import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { PORTFOLIO_EMAIL } from '../data/portfolioData';

interface FooterProps {
  onOpenProfileModal: (platform: 'linkedin' | 'github') => void;
}

export function Footer({ onOpenProfileModal }: FooterProps) {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(PORTFOLIO_EMAIL).catch(() => {});
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="w-full border-t border-light-outline-variant/60 bg-light-surface-container-low no-print">
      <div className="max-w-[1160px] mx-auto px-5 md:px-6 py-6 md:py-8 flex flex-col md:flex-row md:items-center md:justify-between gap-4 md:gap-6">
        {/* Email Copy + Links */}
        <div className="flex flex-col md:flex-row md:flex-wrap md:items-center gap-4">
          <button
            type="button"
            onClick={handleCopyEmail}
            className="w-full md:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 md:py-2 rounded bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary cursor-pointer"
          >
            {copied ? (
              <Check className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
            ) : (
              <Copy className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
            )}
            <span className="font-mono text-label-sm whitespace-nowrap">
              {copied ? `Copied: ${PORTFOLIO_EMAIL}` : PORTFOLIO_EMAIL}
            </span>
          </button>

          <div className="flex items-center justify-between md:justify-start gap-4">
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenProfileModal('linkedin')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                LinkedIn
              </button>
              <button
                type="button"
                onClick={() => onOpenProfileModal('github')}
                className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap cursor-pointer"
              >
                GitHub
              </button>
            </div>

            <span className="md:hidden px-2.5 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm whitespace-nowrap">
              Targeting APM / PM
            </span>
          </div>
        </div>

        <div className="hidden md:flex items-center gap-2">
          <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-mono text-label-sm whitespace-nowrap">
            Targeting APM / PM roles · San Francisco or Remote
          </span>
        </div>
      </div>
    </footer>
  );
}
