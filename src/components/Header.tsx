import { useState } from 'react';
import { ArrowUpRight, Menu, X } from 'lucide-react';

interface HeaderProps {
  onNavigateHomeSection: (sectionId: 'top' | 'selected-work' | 'philosophy') => void;
  onOpenPrototypes: () => void;
  onOpenResume: () => void;
  onOpenProfileModal: (platform: 'linkedin' | 'github') => void;
}

export function Header({
  onNavigateHomeSection,
  onOpenPrototypes,
  onOpenResume,
  onOpenProfileModal,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleMobileNav = (action: () => void) => {
    setMobileMenuOpen(false);
    action();
  };

  return (
    <header className="w-full border-b border-light-outline-variant/60 bg-light-surface sticky top-0 z-20 no-print">
      {/* Desktop & Mobile Top Row */}
      <div className="max-w-[1160px] mx-auto px-5 md:px-6 h-14 md:h-16 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => handleMobileNav(() => onNavigateHomeSection('top'))}
          className="font-headline text-title-lg text-light-on-surface tracking-tight whitespace-nowrap shrink-0 hover:text-light-primary transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
        >
          Maya Lin
        </button>

        {/* Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigateHomeSection('selected-work')}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            Selected Work
          </button>
          <button
            type="button"
            onClick={onOpenPrototypes}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            Live Prototypes
          </button>
          <button
            type="button"
            onClick={() => onNavigateHomeSection('philosophy')}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={onOpenResume}
            className="font-body text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            Resume (PDF)
          </button>
          <button
            type="button"
            onClick={() => onOpenProfileModal('linkedin')}
            className="inline-flex items-center gap-1 font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary rounded-sm cursor-pointer"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>

        {/* Mobile Actions */}
        <div className="flex md:hidden items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenResume}
            className="font-body text-label-lg text-light-primary hover:underline whitespace-nowrap shrink-0 py-2 px-1 cursor-pointer"
          >
            Resume
          </button>
          <button
            type="button"
            aria-label="Toggle navigation menu"
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex items-center justify-center w-11 h-11 rounded bg-light-surface-container-low text-light-on-surface hover:bg-light-surface-container transition-colors duration-150 cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="md:hidden px-5 pb-4 pt-2 border-t border-light-outline-variant/40 bg-light-surface flex flex-col gap-2"
        >
          <button
            type="button"
            onClick={() => handleMobileNav(() => onNavigateHomeSection('selected-work'))}
            className="text-left py-2 font-body text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
          >
            Selected Work
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav(onOpenPrototypes)}
            className="text-left py-2 font-body text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
          >
            Live Prototypes
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav(() => onNavigateHomeSection('philosophy'))}
            className="text-left py-2 font-body text-label-lg text-light-on-surface hover:text-light-primary cursor-pointer"
          >
            About
          </button>
          <button
            type="button"
            onClick={() => handleMobileNav(() => onOpenProfileModal('linkedin'))}
            className="text-left py-2 font-body text-label-lg text-light-primary inline-flex items-center gap-1 cursor-pointer"
          >
            <span>LinkedIn</span>
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </nav>
      )}
    </header>
  );
}
