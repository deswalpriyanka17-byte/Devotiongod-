import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import { ASHRAMS, UI_COPY } from '../data/content';
import type { AshramItem, Language, ReadingMode } from '../types';
import { DualText } from './LanguageSwitch';

interface AshramsSectionProps {
  mode: ReadingMode;
}

export function AshramsSection({ mode }: AshramsSectionProps) {
  const [selected, setSelected] = useState<AshramItem | null>(null);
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

  return (
    <section
      id="ashrams"
      aria-labelledby="ashrams-heading"
      className="bg-[#F2EDE4] border-b border-[#E5DDD0]"
    >
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
        <div className="max-w-2xl mb-14">
          <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-3">
            {isBoth
              ? `${UI_COPY.ashramsSection.kicker.en} · ${UI_COPY.ashramsSection.kicker.hi}`
              : UI_COPY.ashramsSection.kicker[uiLang]}
          </p>
          <h2
            id="ashrams-heading"
            className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.15] text-[#1F1A17] mb-3"
          >
            <DualText
              text={UI_COPY.ashramsSection.title}
              mode={mode}
              hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1"
            />
          </h2>
          <p className={`text-[15px] leading-relaxed text-[#5C5248] ${isHi ? 'lang-hi' : ''}`}>
            <DualText
              text={UI_COPY.ashramsSection.subtitle}
              mode={mode}
              hiClassName="text-[0.92em] text-[#6E6256] mt-1"
            />
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 border-t border-l border-[#D8CFC0]">
          {ASHRAMS.map((ashram, idx) => (
            <article
              key={ashram.id}
              className="bg-[#FAF8F4] border-r border-b border-[#D8CFC0] p-7 lg:p-8 flex flex-col justify-between gap-6"
            >
              <div>
                <div className="flex items-center gap-2 text-[12px] text-[#6E6256] tabular-nums mb-4">
                  <span className="font-medium text-[#8C4A15]">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{ashram.region[uiLang]}</span>
                  <span aria-hidden="true">·</span>
                  <span>
                    {isHi ? `स्थापना ${ashram.established}` : `Est. ${ashram.established}`}
                  </span>
                </div>

                <h3 className="font-serif text-[1.6rem] font-semibold leading-snug text-[#1F1A17] mb-2">
                  <DualText
                    text={ashram.name}
                    mode={mode}
                    hiClassName="text-[0.82em] text-[#4E443B] mt-0.5"
                  />
                </h3>
                <p className="text-[13px] text-[#6E6256] mb-4">
                  <DualText text={ashram.location} mode={mode} hiClassName="text-[0.94em] mt-0.5" />
                </p>
                <p className={`text-[14.5px] leading-[1.7] text-[#4E443B] ${isHi ? 'lang-hi' : ''}`}>
                  <DualText
                    text={ashram.overview}
                    mode={mode}
                    hiClassName="text-[0.94em] text-[#5C5248] mt-1.5"
                  />
                </p>
              </div>

              <div className="pt-5 border-t border-[#EFE8DC] flex flex-col gap-3">
                <p className="text-[12.5px] text-[#5C5248] tabular-nums">
                  <span className="font-medium text-[#1F1A17]">
                    {isHi ? 'दर्शन समय: ' : 'Darshan: '}
                  </span>
                  {ashram.darshanHours[uiLang]}
                </p>
                <button
                  type="button"
                  onClick={() => setSelected(ashram)}
                  className="inline-flex items-center gap-1.5 self-start text-[13.5px] font-medium text-[#8C4A15] hover:text-[#1F1A17] transition-colors"
                >
                  <span>{UI_COPY.ashramsSection.viewGuide[uiLang]}</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Visitor Guide Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="ashram-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1A17]/60 p-4 sm:p-6"
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-[#FAF8F4] border border-[#D8CFC0] w-full max-w-xl max-h-[88vh] overflow-y-auto p-7 sm:p-9"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#E5DDD0] pb-5 mb-6">
              <div>
                <p className="text-[12px] text-[#8C4A15] font-medium mb-1.5 tabular-nums">
                  {selected.region[uiLang]} · {isHi ? `स्थापना ${selected.established}` : `Est. ${selected.established}`}
                </p>
                <h3
                  id="ashram-modal-title"
                  className="font-serif text-[1.9rem] font-semibold leading-tight text-[#1F1A17]"
                >
                  <DualText
                    text={selected.name}
                    mode={mode}
                    hiClassName="text-[0.82em] text-[#4E443B] mt-1"
                  />
                </h3>
                <p className="text-[13.5px] text-[#5C5248] mt-1">{selected.location[uiLang]}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close guide"
                className="w-10 h-10 inline-flex items-center justify-center text-[#5C5248] hover:text-[#1F1A17] hover:bg-[#F2EDE4] rounded-sm shrink-0 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className={`text-[15px] leading-[1.75] text-[#2B241E] mb-6 ${isHi ? 'lang-hi' : ''}`}>
              <DualText
                text={selected.overview}
                mode={mode}
                hiClassName="text-[0.94em] text-[#4E443B] mt-2"
              />
            </p>

            <dl className="divide-y divide-[#EFE8DC] border-y border-[#E5DDD0] mb-6">
              <div className="py-3.5">
                <dt className="text-[12px] text-[#6E6256] mb-0.5">
                  {isHi ? 'दर्शन समय' : isBoth ? 'Typical Darshan Hours / दर्शन समय' : 'Typical Darshan Hours'}
                </dt>
                <dd className="text-[14px] font-medium text-[#1F1A17] tabular-nums">
                  <DualText text={selected.darshanHours} mode={mode} hiClassName="font-normal text-[#4E443B] mt-0.5" />
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-[12px] text-[#6E6256] mb-0.5">
                  {isHi ? 'सर्वोत्तम मौसम' : isBoth ? 'Best Season / सर्वोत्तम मौसम' : 'Best Season to Visit'}
                </dt>
                <dd className="text-[14px] font-medium text-[#1F1A17]">
                  <DualText text={selected.bestSeason} mode={mode} hiClassName="font-normal text-[#4E443B] mt-0.5" />
                </dd>
              </div>
              <div className="py-3.5">
                <dt className="text-[12px] text-[#6E6256] mb-0.5">
                  {isHi ? 'निकटतम स्टेशन व मार्ग' : isBoth ? 'Nearest Transit / निकटतम मार्ग' : 'Nearest Transit'}
                </dt>
                <dd className="text-[14px] font-medium text-[#1F1A17]">
                  <DualText text={selected.nearestTransit} mode={mode} hiClassName="font-normal text-[#4E443B] mt-0.5" />
                </dd>
              </div>
            </dl>

            <div className="mb-8">
              <p className="text-[12px] font-medium tracking-[0.04em] text-[#8C4A15] mb-3">
                {isHi
                  ? 'दर्शन मर्यादा एवं सुझाव'
                  : isBoth
                  ? 'Visitor Notes & Etiquette / दर्शन मर्यादा'
                  : 'Visitor Notes & Etiquette'}
              </p>
              <ul className="space-y-2.5 text-[14px] leading-relaxed text-[#4E443B] list-disc pl-5">
                {mode === 'both'
                  ? selected.etiquette.en.map((tip, idx) => (
                      <li key={idx}>
                        <span>{tip}</span>
                        {selected.etiquette.hi[idx] && (
                          <span lang="hi" className="block lang-hi text-[0.94em] text-[#5C5248] mt-0.5">
                            {selected.etiquette.hi[idx]}
                          </span>
                        )}
                      </li>
                    ))
                  : selected.etiquette[uiLang].map((tip, idx) => (
                      <li key={idx} className={isHi ? 'lang-hi' : ''}>
                        {tip}
                      </li>
                    ))}
              </ul>
            </div>

            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="px-4 py-2 text-[13px] font-medium bg-[#1F1A17] text-[#FAF8F4] hover:bg-[#8C4A15] rounded-sm transition-colors"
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
