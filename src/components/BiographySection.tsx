import { Bookmark, BookmarkCheck, Minus, Plus } from 'lucide-react';
import { BIOGRAPHY_CHAPTERS, UI_COPY } from '../data/content';
import type { Language, ReadingMode } from '../types';
import { DualText } from './LanguageSwitch';
import { ResilientImage } from './ResilientImage';

interface BiographySectionProps {
  mode: ReadingMode;
  activeChapterId: string;
  onSelectChapter: (id: string) => void;
  bookmarkedChapters: string[];
  onToggleBookmark: (id: string) => void;
  fontScale: number;
  onAdjustFontScale: (delta: number) => void;
}

export function BiographySection({
  mode,
  activeChapterId,
  onSelectChapter,
  bookmarkedChapters,
  onToggleBookmark,
  fontScale,
  onAdjustFontScale,
}: BiographySectionProps) {
  const uiLang: Language = mode === 'hi' ? 'hi' : 'en';
  const isHi = mode === 'hi';
  const isBoth = mode === 'both';

  const scrollToChapter = (id: string) => {
    onSelectChapter(id);
    const el = document.getElementById(`chapter-${id}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="biography"
      aria-labelledby="biography-heading"
      className="border-b border-[#E5DDD0] bg-[#FAF8F4]"
    >
      {/* Section Header */}
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 pt-16 lg:pt-24 pb-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-[#E5DDD0] pb-8">
          <div className="max-w-2xl">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-3">
              {isBoth
                ? `${UI_COPY.chaptersHeader.kicker.en} · ${UI_COPY.chaptersHeader.kicker.hi}`
                : UI_COPY.chaptersHeader.kicker[uiLang]}
            </p>
            <h2
              id="biography-heading"
              className="font-serif text-[clamp(2rem,3.6vw,3.1rem)] font-semibold leading-[1.12] text-[#1F1A17]"
            >
              <DualText
                text={UI_COPY.chaptersHeader.title}
                mode={mode}
                hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1.5"
              />
            </h2>
          </div>

          {/* Reading controls toolbar */}
          <div className="flex items-center gap-4 shrink-0">
            <div className="flex items-center gap-1 border border-[#D8CFC0] bg-[#F5F1E9] rounded-sm px-2 py-1">
              <span className="text-[12px] text-[#5C5248] px-1.5 whitespace-nowrap">
                {UI_COPY.chaptersHeader.textSize[uiLang]}
              </span>
              <button
                type="button"
                onClick={() => onAdjustFontScale(-1)}
                disabled={fontScale <= 0}
                aria-label="Decrease text size"
                className="w-8 h-8 inline-flex items-center justify-center text-[#1F1A17] hover:bg-[#E5DDD0] disabled:opacity-40 rounded-sm transition-colors"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => onAdjustFontScale(1)}
                disabled={fontScale >= 2}
                aria-label="Increase text size"
                className="w-8 h-8 inline-flex items-center justify-center text-[#1F1A17] hover:bg-[#E5DDD0] disabled:opacity-40 rounded-sm transition-colors"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Horizontal Chapter Index Rail */}
        <nav
          aria-label="Biography chapters"
          className="flex items-center gap-2 overflow-x-auto py-5 border-b border-[#EFE8DC] -mx-6 px-6 lg:mx-0 lg:px-0"
        >
          {BIOGRAPHY_CHAPTERS.map((chapter) => {
            const isActive = activeChapterId === chapter.id;
            const isSaved = bookmarkedChapters.includes(chapter.id);
            return (
              <button
                key={chapter.id}
                type="button"
                onClick={() => scrollToChapter(chapter.id)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-[13px] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15] ${
                  isActive
                    ? 'bg-[#1F1A17] text-[#FAF8F4]'
                    : 'text-[#5C5248] hover:bg-[#F2EDE4] hover:text-[#1F1A17]'
                }`}
              >
                <span className="tabular-nums opacity-75">{chapter.number}.</span>
                <span>{chapter.title[uiLang]}</span>
                {isSaved && (
                  <BookmarkCheck
                    className={`w-3.5 h-3.5 ${isActive ? 'text-[#E7C296]' : 'text-[#8C4A15]'}`}
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Chapters: Asymmetric 70/30 Reading Canvas with Margin Notes */}
      <div className="max-w-[1240px] mx-auto px-6 lg:px-10 pb-20 lg:pb-28 divide-y divide-[#E5DDD0]">
        {BIOGRAPHY_CHAPTERS.map((chapter) => {
          const isSaved = bookmarkedChapters.includes(chapter.id);
          const bodySizeClass =
            fontScale === 0
              ? 'text-[15.5px] leading-[1.82]'
              : fontScale === 2
              ? 'text-[19px] leading-[1.9]'
              : 'text-[17px] leading-[1.85]';

          return (
            <article
              key={chapter.id}
              id={`chapter-${chapter.id}`}
              className="scroll-mt-32 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start"
            >
              {/* Main Narrative Column (~68% width) */}
              <div className="lg:col-span-8">
                <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
                  <div className="flex flex-wrap items-center gap-2 text-[12.5px] text-[#5C5248] tabular-nums">
                    <span className="font-semibold text-[#8C4A15]">
                      {isHi
                        ? `अध्याय ${chapter.number}`
                        : isBoth
                        ? `Chapter ${chapter.number} / अध्याय ${chapter.number}`
                        : `Chapter ${chapter.number}`}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.period[uiLang]}</span>
                    <span aria-hidden="true">·</span>
                    <span>{chapter.location[uiLang]}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onToggleBookmark(chapter.id)}
                    aria-pressed={isSaved}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] font-medium rounded-sm border transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15] ${
                      isSaved
                        ? 'border-[#8C4A15] bg-[#8C4A15]/10 text-[#6E390F]'
                        : 'border-[#D8CFC0] text-[#5C5248] hover:border-[#8C4A15] hover:text-[#1F1A17]'
                    }`}
                  >
                    {isSaved ? (
                      <BookmarkCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {isSaved
                        ? UI_COPY.chaptersHeader.saved[uiLang]
                        : UI_COPY.chaptersHeader.bookmark[uiLang]}
                    </span>
                  </button>
                </div>

                <h3 className="font-serif text-[clamp(1.75rem,2.8vw,2.45rem)] font-semibold leading-[1.18] text-[#1F1A17] mb-3">
                  <DualText
                    text={chapter.title}
                    mode={mode}
                    hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1"
                  />
                </h3>
                <p
                  className={`font-serif italic text-[1.18rem] leading-relaxed text-[#5C5248] mb-8 max-w-[60ch] ${
                    isHi ? 'lang-hi not-italic' : ''
                  }`}
                >
                  <DualText
                    text={chapter.subtitle}
                    mode={mode}
                    hiClassName="not-italic text-[0.94em] text-[#6E6256] mt-1.5"
                  />
                </p>

                {/* Paragraphs: English only, Hindi only, or Paired Bilingual */}
                <div className={`space-y-6 max-w-[66ch] text-[#2B241E] ${bodySizeClass}`}>
                  {mode === 'both'
                    ? chapter.paragraphs.en.map((enPara, idx) => (
                        <div
                          key={idx}
                          className="pb-6 border-b border-[#EFE8DC] last:border-b-0 last:pb-0 space-y-2.5"
                        >
                          <p className={idx === 0 ? 'editorial-dropcap' : ''}>{enPara}</p>
                          {chapter.paragraphs.hi[idx] && (
                            <p lang="hi" className="lang-hi text-[0.95em] leading-[1.9] text-[#4E443B]">
                              {chapter.paragraphs.hi[idx]}
                            </p>
                          )}
                        </div>
                      ))
                    : chapter.paragraphs[uiLang].map((para, idx) => (
                        <p
                          key={idx}
                          lang={isHi ? 'hi' : 'en'}
                          className={`${idx === 0 ? 'editorial-dropcap' : ''} ${
                            isHi ? 'lang-hi' : ''
                          }`}
                        >
                          {para}
                        </p>
                      ))}
                </div>

                {chapter.pullQuote && (
                  <blockquote className="my-10 py-8 border-y border-[#D8CFC0] max-w-[62ch]">
                    <p
                      className={`font-serif italic text-[clamp(1.35rem,2.1vw,1.75rem)] leading-[1.42] text-[#1F1A17] ${
                        isHi ? 'lang-hi not-italic' : ''
                      }`}
                    >
                      {mode === 'both' ? (
                        <>
                          <span className="block">“{chapter.pullQuote.text.en}”</span>
                          <span
                            lang="hi"
                            className="block lang-hi not-italic text-[0.82em] text-[#4E443B] mt-3"
                          >
                            “{chapter.pullQuote.text.hi}”
                          </span>
                        </>
                      ) : (
                        <>“{chapter.pullQuote.text[uiLang]}”</>
                      )}
                    </p>
                    <footer className="mt-3 text-[12.5px] text-[#5C5248]">
                      — {chapter.pullQuote.source[uiLang]}
                    </footer>
                  </blockquote>
                )}

                <p className="mt-8 pt-5 border-t border-[#EFE8DC] text-[12.5px] leading-relaxed text-[#5C5248] max-w-[64ch]">
                  <span className="font-semibold text-[#8C4A15] mr-1.5 tabular-nums">
                    [{chapter.number}]
                  </span>
                  <DualText
                    text={chapter.footnote}
                    mode={mode}
                    hiClassName="text-[#6E6256] mt-1"
                  />
                </p>
              </div>

              {/* Archival Margin Rail (~32% width) */}
              <aside className="lg:col-span-4 space-y-8 lg:pt-12">
                {chapter.plate && (
                  <figure>
                    <div className="overflow-hidden bg-[#EFE8DC] aspect-[4/3]">
                      <ResilientImage
                        src={chapter.plate.src}
                        alt={chapter.plate.alt[uiLang]}
                        fallbackTitle={chapter.title[uiLang]}
                        cropEdge={chapter.plate.cropEdge}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <figcaption className="mt-3 font-serif italic text-[13.5px] leading-relaxed text-[#5C5248]">
                      <span className="not-italic font-sans font-medium text-[11.5px] tracking-[0.04em] text-[#8C4A15] mr-2">
                        {chapter.plate.figureNumber}
                      </span>
                      <DualText
                        text={chapter.plate.caption}
                        mode={mode}
                        hiClassName="not-italic text-[0.94em] mt-1"
                      />
                    </figcaption>
                  </figure>
                )}

                <div className="border-t border-[#D8CFC0] pt-5">
                  <p className="text-[12px] font-medium tracking-[0.05em] text-[#8C4A15] mb-4">
                    {isHi ? 'प्रमुख विवरण' : isBoth ? 'Archival Record · प्रमुख विवरण' : 'Archival Record'}
                  </p>
                  <dl className="divide-y divide-[#EFE8DC]">
                    {chapter.facts.map((fact, fIdx) => (
                      <div key={fIdx} className="py-3 flex flex-col gap-0.5">
                        <dt className="text-[12px] text-[#6E6256]">
                          {isBoth ? `${fact.label.en} / ${fact.label.hi}` : fact.label[uiLang]}
                        </dt>
                        <dd className={`text-[14px] font-medium text-[#1F1A17] ${isHi ? 'lang-hi' : ''}`}>
                          <DualText
                            text={fact.value}
                            mode={mode}
                            hiClassName="text-[0.92em] font-normal text-[#4E443B] mt-0.5"
                          />
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </aside>
            </article>
          );
        })}
      </div>
    </section>
  );
}
