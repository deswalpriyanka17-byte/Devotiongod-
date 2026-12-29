import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { FACEBOOK_PAGE_URL, UI_COPY } from '../data/content';
import type { Language, ReadingMode } from '../types';
import { LanguageSwitch } from './LanguageSwitch';

interface HeaderProps {
  mode: ReadingMode;
  onModeChange: (mode: ReadingMode) => void;
  activeSection: string;
}

export function Header({ mode, onModeChange, activeSection }: HeaderProps) {
  const [progress, setProgress] = useState(0);
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLang: Language = mode === 'hi' ? 'hi' : 'en';

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setProgress(0);
        return;
      }
      setProgress(Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)));
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const navItems = [
    { id: 'biography', href: '#biography', label: UI_COPY.nav.biography[navLang] },
    { id: 'teachings', href: '#teachings', label: UI_COPY.nav.teachings[navLang] },
    { id: 'leelas', href: '#leelas', label: UI_COPY.nav.leelas[navLang] },
    { id: 'ashrams', href: '#ashrams', label: UI_COPY.nav.ashrams[navLang] },
    { id: 'literature', href: '#literature', label: UI_COPY.nav.literature[navLang] },
  ];

  return (
    <div className="sticky top-0 z-40">
      <header className="bg-[#FAF8F4]/95 backdrop-blur-sm border-b border-[#E5DDD0]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 h-14 sm:h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="font-serif text-[1.45rem] sm:text-[1.5rem] font-semibold tracking-tight text-[#1F1A17] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A15]"
          >
            {UI_COPY.brand}
          </a>

          {/* Zone 2: 5 Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-7"
          >
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  className={`text-[13px] font-medium tracking-[0.01em] whitespace-nowrap shrink-0 py-1 border-b transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C4A15] ${
                    isActive
                      ? 'text-[#8C4A15] border-[#8C4A15]'
                      : 'text-[#5C5248] border-transparent hover:text-[#1F1A17] hover:border-[#C7BBA9]'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-[13px] font-medium text-[#FAF8F4] bg-[#1F1A17] hover:bg-[#8C4A15] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15]"
            >
              {UI_COPY.nav.followPage[navLang]}
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileOpen}
              className="md:hidden inline-flex items-center justify-center w-10 h-10 text-[#1F1A17] hover:bg-[#F2EDE4] rounded-sm transition-colors"
            >
              {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {mobileOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-[#E5DDD0] bg-[#FAF8F4] px-6 py-4"
          >
            <div className="flex flex-col divide-y divide-[#EFE8DC]">
              {navItems.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="py-3 text-[15px] font-medium text-[#1F1A17] hover:text-[#8C4A15] transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-4 pb-1">
                <a
                  href={FACEBOOK_PAGE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setMobileOpen(false)}
                  className="inline-flex w-full items-center justify-center px-4 py-3 text-[14px] font-medium text-[#FAF8F4] bg-[#1F1A17] hover:bg-[#8C4A15] rounded-sm transition-colors"
                >
                  {UI_COPY.nav.followPage[navLang]}
                </a>
              </div>
            </div>
          </nav>
        )}

        {/* Subtle reading progress hairline */}
        <div className="h-[2px] w-full bg-transparent overflow-hidden" aria-hidden="true">
          <div
            className="h-full bg-[#8C4A15] transition-transform duration-150 ease-out origin-left"
            style={{ transform: `scaleX(${progress / 100})` }}
          />
        </div>
      </header>

      {/* Always-accessible slim Language Version Bar (English / हिन्दी / Both) */}
      <div className="bg-[#F2EDE4]/95 backdrop-blur-sm border-b border-[#E5DDD0]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 h-10 flex items-center justify-between gap-4">
          <span className="hidden sm:inline text-[12px] text-[#5C5248] whitespace-nowrap">
            {mode === 'hi'
              ? 'भाषा संस्करण: हिन्दी'
              : mode === 'both'
              ? 'Language Edition: English & हिन्दी'
              : 'Language Edition: English'}
          </span>
          <div className="flex items-center justify-center sm:justify-end w-full sm:w-auto">
            <LanguageSwitch mode={mode} onChange={onModeChange} size="sm" variant="subtle" />
          </div>
        </div>
      </div>
    </div>
  );
}
