import { useMemo, useState } from 'react';
import {
  Bookmark,
  BookmarkCheck,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
} from 'lucide-react';
import { TEACHINGS, UI_COPY } from '../data/content';
import type { Language, ReadingMode, TeachingTheme } from '../types';
import { DualText } from './LanguageSwitch';

interface TeachingsSectionProps {
  mode: ReadingMode;
  savedQuoteIds: string[];
  onToggleSaveQuote: (id: string) => void;
}

const THEME_LABELS: Record<TeachingTheme, { en: string; hi: string }> = {
  all: { en: 'All', hi: 'सभी' },
  love: { en: 'Love', hi: 'प्रेम' },
  service: { en: 'Service', hi: 'सेवा' },
  faith: { en: 'Faith', hi: 'विश्वास' },
  surrender: { en: 'Surrender', hi: 'समर्पण' },
};

export function TeachingsSection({
  mode,
  savedQuoteIds,
  onToggleSaveQuote,
}: TeachingsSectionProps) {
  const [theme, setTheme] = useState<TeachingTheme>('all');
  const [index, setIndex] = useState(0);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const uiLang: Language = mode === 'hi' ? 'hi' : 'en';
  const isHi = mode === 'hi';
  const isBoth = mode === 'both';

  const filtered = useMemo(
    () => (theme === 'all' ? TEACHINGS : TEACHINGS.filter((t) => t.theme === theme)),
    [theme]
  );

  const safeIndex = index >= filtered.length ? 0 : index;
  const activeQuote = filtered[safeIndex] ?? TEACHINGS[0];
  const isSaved = savedQuoteIds.includes(activeQuote.id);

  const handleThemeChange = (next: TeachingTheme) => {
    setTheme(next);
    setIndex(0);
  };

  const handleCopy = async () => {
    const text =
      mode === 'both'
        ? `“${activeQuote.quote.en}”\n“${activeQuote.quote.hi}”\n— Shri Neem Karoli Baba (${activeQuote.source.en})`
        : `“${activeQuote.quote[uiLang]}” — Shri Neem Karoli Baba (${activeQuote.source[uiLang]})`;
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(activeQuote.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    } catch {
      setCopiedId(activeQuote.id);
      window.setTimeout(() => setCopiedId(null), 1800);
    }
  };

  return (
    <section
      id="teachings"
      aria-labelledby="teachings-heading"
      className="bg-[#F2EDE4] border-b border-[#E5DDD0]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        {/* Part 1: Four Eternal Pillars */}
        <div className="mb-20 lg:mb-24">
          <div className="max-w-2xl mb-12">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-3">
              {isBoth
                ? `${UI_COPY.pillars.kicker.en} · ${UI_COPY.pillars.kicker.hi}`
                : UI_COPY.pillars.kicker[uiLang]}
            </p>
            <h2
              id="teachings-heading"
              className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.15] text-[#1F1A17]"
            >
              <DualText
                text={UI_COPY.pillars.title}
                mode={mode}
                hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1"
              />
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-10 border-t border-[#D8CFC0] pt-10">
            {UI_COPY.pillars.items.map((item) => (
              <div key={item.num} className="flex flex-col">
                <span className="font-serif text-[1.1rem] text-[#8C4A15] tabular-nums mb-2">
                  {item.num}.
                </span>
                <h3 className="font-serif text-[1.6rem] font-semibold text-[#1F1A17] leading-snug mb-3">
                  <DualText
                    text={item.title}
                    mode={mode}
                    hiClassName="text-[0.82em] text-[#6E390F] mt-0.5"
                  />
                </h3>
                <p className={`text-[14.5px] leading-[1.7] text-[#4E443B] ${isHi ? 'lang-hi' : ''}`}>
                  <DualText
                    text={item.body}
                    mode={mode}
                    hiClassName="text-[0.94em] text-[#5C5248] mt-2"
                  />
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Part 2: Interactive Teaching Reflection Reader */}
        <div className="bg-[#FAF8F4] border border-[#DFD6C7] p-7 sm:p-10 lg:p-14">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-8 border-b border-[#EFE8DC]">
            <div>
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-1.5">
                {UI_COPY.teachingsSection.kicker[uiLang]}
              </p>
              <h3 className="font-serif text-[1.85rem] font-semibold text-[#1F1A17]">
                <DualText
                  text={UI_COPY.teachingsSection.title}
                  mode={mode}
                  hiClassName="text-[0.82em] text-[#4E443B] mt-1"
                />
              </h3>
            </div>

            {/* Interactive filter buttons */}
            <div
              role="tablist"
              aria-label="Filter teachings by theme"
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE4] rounded-sm"
            >
              {(Object.keys(THEME_LABELS) as TeachingTheme[]).map((key) => {
                const active = theme === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleThemeChange(key)}
                    className={`px-3.5 py-1.5 text-[12.5px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FAF8F4] text-[#1F1A17] shadow-xs'
                        : 'text-[#5C5248] hover:text-[#1F1A17]'
                    }`}
                  >
                    {THEME_LABELS[key][uiLang]}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Quote Stage */}
          <div className="py-10 lg:py-14 max-w-3xl">
            <p className="text-[12.5px] text-[#6E6256] tabular-nums mb-4">
              {isBoth
                ? `${THEME_LABELS[activeQuote.theme].en} / ${THEME_LABELS[activeQuote.theme].hi}`
                : THEME_LABELS[activeQuote.theme][uiLang]}
              <span className="mx-2" aria-hidden="true">
                ·
              </span>
              {safeIndex + 1} / {filtered.length}
            </p>
            <blockquote
              className={`font-serif italic text-[clamp(1.65rem,2.9vw,2.45rem)] leading-[1.35] text-[#1F1A17] mb-6 ${
                isHi ? 'lang-hi not-italic' : ''
              }`}
            >
              {isBoth ? (
                <>
                  <span className="block">“{activeQuote.quote.en}”</span>
                  <span
                    lang="hi"
                    className="block lang-hi not-italic text-[0.82em] text-[#4E443B] mt-4 leading-[1.55]"
                  >
                    “{activeQuote.quote.hi}”
                  </span>
                </>
              ) : (
                <>“{activeQuote.quote[uiLang]}”</>
              )}
            </blockquote>
            <p className={`text-[15px] leading-[1.7] text-[#4E443B] mb-3 max-w-[60ch] ${isHi ? 'lang-hi' : ''}`}>
              <DualText
                text={activeQuote.context}
                mode={mode}
                hiClassName="text-[0.94em] text-[#5C5248] mt-1.5"
              />
            </p>
            <p className="text-[12.5px] text-[#6E6256]">
              — {activeQuote.source[uiLang]}
            </p>
          </div>

          {/* Bottom Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t border-[#EFE8DC]">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setIndex((prev) => (prev - 1 + filtered.length) % filtered.length)
                }
                aria-label={UI_COPY.teachingsSection.prev[uiLang]}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#1F1A17] border border-[#D8CFC0] hover:border-[#8C4A15] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>{UI_COPY.teachingsSection.prev[uiLang]}</span>
              </button>
              <button
                type="button"
                onClick={() => setIndex((prev) => (prev + 1) % filtered.length)}
                aria-label={UI_COPY.teachingsSection.next[uiLang]}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#1F1A17] border border-[#D8CFC0] hover:border-[#8C4A15] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                <span>{UI_COPY.teachingsSection.next[uiLang]}</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium text-[#5C5248] hover:text-[#1F1A17] border border-[#D8CFC0] hover:border-[#8C4A15] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {copiedId === activeQuote.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#8C4A15]" aria-hidden="true" />
                    <span>{UI_COPY.teachingsSection.copied[uiLang]}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" aria-hidden="true" />
                    <span>{UI_COPY.teachingsSection.copy[uiLang]}</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onToggleSaveQuote(activeQuote.id)}
                aria-pressed={isSaved}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2 text-[13px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 ${
                  isSaved
                    ? 'border-[#8C4A15] bg-[#8C4A15] text-[#FAF8F4]'
                    : 'border-[#1F1A17] bg-[#1F1A17] text-[#FAF8F4] hover:bg-[#8C4A15] hover:border-[#8C4A15]'
                }`}
              >
                {isSaved ? (
                  <BookmarkCheck className="w-4 h-4" aria-hidden="true" />
                ) : (
                  <Bookmark className="w-4 h-4" aria-hidden="true" />
                )}
                <span>
                  {isSaved
                    ? UI_COPY.teachingsSection.saved[uiLang]
                    : UI_COPY.teachingsSection.save[uiLang]}
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
