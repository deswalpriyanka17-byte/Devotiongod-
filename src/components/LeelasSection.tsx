import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { LEELAS, UI_COPY } from '../data/content';
import type { Language, LeelaCategory, LeelaItem, ReadingMode } from '../types';
import { DualText } from './LanguageSwitch';
import { ResilientImage } from './ResilientImage';

interface LeelasSectionProps {
  mode: ReadingMode;
}

const CATEGORY_LABELS: Record<LeelaCategory, { en: string; hi: string }> = {
  all: { en: 'All Accounts', hi: 'सभी कथाएँ' },
  kainchi: { en: 'Kainchi Dham', hi: 'कैंची धाम' },
  grace: { en: 'Grace', hi: 'कृपा' },
  protection: { en: 'Protection', hi: 'रक्षा' },
  devotion: { en: 'Devotion', hi: 'भक्ति' },
};

export function LeelasSection({ mode }: LeelasSectionProps) {
  const [category, setCategory] = useState<LeelaCategory>('all');
  const [selected, setSelected] = useState<LeelaItem | null>(null);
  const uiLang: Language = mode === 'hi' ? 'hi' : 'en';
  const isHi = mode === 'hi';
  const isBoth = mode === 'both';

  useEffect(() => {
    if (!selected) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selected]);

  const filtered = useMemo(
    () => (category === 'all' ? LEELAS : LEELAS.filter((item) => item.category === category)),
    [category]
  );

  const lead = category === 'all' ? filtered.find((i) => i.featured) : filtered[0];
  const rest = filtered.filter((i) => i.id !== lead?.id);

  return (
    <section
      id="leelas"
      aria-labelledby="leelas-heading"
      className="bg-[#FAF8F4] border-b border-[#E5DDD0]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD0] mb-12">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-3">
              {isBoth
                ? `${UI_COPY.leelasSection.kicker.en} · ${UI_COPY.leelasSection.kicker.hi}`
                : UI_COPY.leelasSection.kicker[uiLang]}
            </p>
            <h2
              id="leelas-heading"
              className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.15] text-[#1F1A17] mb-3"
            >
              <DualText
                text={UI_COPY.leelasSection.title}
                mode={mode}
                hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1"
              />
            </h2>
            <p className={`text-[15px] leading-relaxed text-[#5C5248] ${isHi ? 'lang-hi' : ''}`}>
              <DualText
                text={UI_COPY.leelasSection.subtitle}
                mode={mode}
                hiClassName="text-[0.92em] text-[#6E6256] mt-1"
              />
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter eyewitness leelas"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#F2EDE4] rounded-sm shrink-0"
          >
            {(Object.keys(CATEGORY_LABELS) as LeelaCategory[]).map((key) => {
              const active = category === key;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(key)}
                  className={`px-3 py-1.5 text-[12.5px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#FAF8F4] text-[#1F1A17] shadow-xs'
                      : 'text-[#5C5248] hover:text-[#1F1A17]'
                  }`}
                >
                  {CATEGORY_LABELS[key][uiLang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-tier Editorial Front-Page Layout */}
        {lead && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Lead Story */}
            <article className="lg:col-span-7 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#E5DDD0] pb-10 lg:pb-0 lg:pr-10">
              <div>
                {lead.image && (
                  <div className="overflow-hidden bg-[#EFE8DC] aspect-[16/10] mb-6">
                    <ResilientImage
                      src={lead.image.src}
                      alt={lead.image.alt[uiLang]}
                      fallbackTitle={lead.title[uiLang]}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5C5248] mb-3 tabular-nums">
                  <span className="text-[#8C4A15] font-medium">
                    {CATEGORY_LABELS[lead.category][uiLang]}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{lead.location[uiLang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>{lead.era[uiLang]}</span>
                </div>

                <h3 className="font-serif text-[clamp(1.75rem,2.7vw,2.35rem)] font-semibold leading-[1.18] text-[#1F1A17] mb-3">
                  <DualText
                    text={lead.title}
                    mode={mode}
                    hiClassName="text-[0.82em] text-[#4E443B] mt-1"
                  />
                </h3>
                <p className={`text-[15.5px] leading-[1.75] text-[#4E443B] max-w-[60ch] mb-6 ${isHi ? 'lang-hi' : ''}`}>
                  <DualText
                    text={lead.summary}
                    mode={mode}
                    hiClassName="text-[0.94em] text-[#5C5248] mt-1.5"
                  />
                </p>
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setSelected(lead)}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#8C4A15] hover:text-[#1F1A17] border-b border-[#8C4A15]/40 hover:border-[#1F1A17] pb-0.5 transition-colors"
                >
                  <span>{UI_COPY.leelasSection.readFull[uiLang]}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>

            {/* Archive List */}
            <div className="lg:col-span-5 divide-y divide-[#E5DDD0]">
              {rest.map((item) => (
                <article
                  key={item.id}
                  className="py-6 first:pt-0 last:pb-0 flex flex-col gap-2"
                >
                  <div className="flex flex-wrap items-center gap-2 text-[12px] text-[#6E6256] tabular-nums">
                    <span className="text-[#8C4A15] font-medium">
                      {CATEGORY_LABELS[item.category][uiLang]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{item.location[uiLang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{item.era[uiLang]}</span>
                  </div>
                  <h3 className="font-serif text-[1.45rem] font-semibold leading-snug text-[#1F1A17]">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="text-left hover:text-[#8C4A15] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15]"
                    >
                      <DualText
                        text={item.title}
                        mode={mode}
                        hiClassName="text-[0.82em] text-[#4E443B] mt-0.5"
                      />
                    </button>
                  </h3>
                  <p className={`text-[14px] leading-relaxed text-[#5C5248] ${isHi ? 'lang-hi' : ''}`}>
                    <DualText
                      text={item.summary}
                      mode={mode}
                      hiClassName="text-[0.94em] text-[#6E6256] mt-1"
                    />
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={() => setSelected(item)}
                      className="inline-flex items-center gap-1 text-[13px] font-medium text-[#8C4A15] hover:text-[#1F1A17] transition-colors"
                    >
                      <span>{UI_COPY.leelasSection.readFull[uiLang]}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              ))}
              {rest.length === 0 && (
                <p className="text-[14px] text-[#5C5248] py-4">
                  {isHi
                    ? 'इस श्रेणी में यही एक प्रमुख विवरण प्रदर्शित है।'
                    : 'This featured account is currently the sole entry in this category.'}
                </p>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Story Reading Drawer / Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="leela-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/60 p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FAF8F4] border border-[#D8CFC0] w-full max-w-2xl max-h-[88vh] overflow-y-auto p-7 sm:p-10"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-5 mb-6">
              <div>
                <p className="text-[12px] text-[#8C4A15] font-medium mb-2 tabular-nums">
                  {CATEGORY_LABELS[selected.category][uiLang]}
                  <span className="mx-2 text-[#C7BBA9]" aria-hidden="true">·</span>
                  <span className="text-[#5C5248]">{selected.location[uiLang]}</span>
                  <span className="mx-2 text-[#C7BBA9]" aria-hidden="true">·</span>
                  <span className="text-[#5C5248]">{selected.era[uiLang]}</span>
                </p>
                <h3
                  id="leela-modal-title"
                  className="font-serif text-[clamp(1.65rem,2.6vw,2.2rem)] font-semibold leading-tight text-[#1F1A17]"
                >
                  <DualText
                    text={selected.title}
                    mode={mode}
                    hiClassName="text-[0.82em] text-[#4E443B] mt-1"
                  />
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close story"
                className="w-10 h-10 inline-flex items-center justify-center text-[#5C5248] hover:text-[#1F1A17] hover:bg-[#F2EDE4] rounded-sm shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selected.image && (
              <figure className="mb-6">
                <div className="overflow-hidden aspect-[16/10] bg-[#EFE8DC]">
                  <ResilientImage
                    src={selected.image.src}
                    alt={selected.image.alt[uiLang]}
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-2 font-serif italic text-[13px] text-[#5C5248]">
                  <DualText
                    text={selected.image.caption}
                    mode={mode}
                    hiClassName="not-italic mt-1"
                  />
                </figcaption>
              </figure>
            )}

            <div className="space-y-5 text-[16px] leading-[1.82] text-[#2B241E]">
              {mode === 'both'
                ? selected.story.en.map((enPara, idx) => (
                    <div key={idx} className="pb-5 border-b border-[#EFE8DC] last:border-b-0 space-y-2">
                      <p>{enPara}</p>
                      {selected.story.hi[idx] && (
                        <p lang="hi" className="lang-hi text-[0.95em] leading-[1.9] text-[#4E443B]">
                          {selected.story.hi[idx]}
                        </p>
                      )}
                    </div>
                  ))
                : selected.story[uiLang].map((p, idx) => (
                    <p key={idx} lang={isHi ? 'hi' : 'en'} className={isHi ? 'lang-hi' : ''}>
                      {p}
                    </p>
                  ))}
            </div>

            <div className="mt-8 pt-5 border-t border-[#E5DDD0] flex items-center justify-between gap-4">
              <p className="text-[12.5px] text-[#5C5248]">
                {isHi ? 'स्रोत: ' : 'Source: '}
                {selected.source[uiLang]}
              </p>
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 text-[13px] font-medium bg-[#1F1A17] text-[#FAF8F4] hover:bg-[#8C4A15] rounded-sm transition-colors whitespace-nowrap shrink-0"
              >
                {isHi ? 'बंद करें' : 'Close'}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
