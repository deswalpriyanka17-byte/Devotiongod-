import { useMemo, useState } from 'react';
import type { FormEvent } from 'react';
import { ArrowUpRight, Trash2 } from 'lucide-react';
import { FACEBOOK_PAGE_URL, LITERATURE, UI_COPY } from '../data/content';
import type { BookType, Language, ReadingMode, ReflectionNote } from '../types';
import { DualText } from './LanguageSwitch';

interface LiteratureAndCommunityProps {
  mode: ReadingMode;
  notes: ReflectionNote[];
  onAddNote: (text: string) => void;
  onDeleteNote: (id: string) => void;
}

const BOOK_TYPE_LABELS: Record<BookType, { en: string; hi: string }> = {
  all: { en: 'All', hi: 'सभी' },
  biography: { en: 'Biography', hi: 'जीवनी' },
  memoir: { en: 'Memoir', hi: 'संस्मरण' },
  teachings: { en: 'Teachings', hi: 'उपदेश' },
};

export function LiteratureAndCommunity({
  mode,
  notes,
  onAddNote,
  onDeleteNote,
}: LiteratureAndCommunityProps) {
  const [bookType, setBookType] = useState<BookType>('all');
  const [draft, setDraft] = useState('');
  const uiLang: Language = mode === 'hi' ? 'hi' : 'en';
  const isHi = mode === 'hi';
  const isBoth = mode === 'both';

  const filteredBooks = useMemo(
    () => (bookType === 'all' ? LITERATURE : LITERATURE.filter((b) => b.type === bookType)),
    [bookType]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    onAddNote(cleaned);
    setDraft('');
  };

  return (
    <>
      {/* Literature & Bibliography */}
      <section
        id="literature"
        aria-labelledby="literature-heading"
        className="bg-[#FAF8F4] border-b border-[#E5DDD0]"
      >
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-28">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E5DDD0] mb-8">
            <div className="max-w-2xl">
              <p className="text-[12px] font-medium tracking-[0.06em] text-[#8C4A15] mb-3">
                {isBoth
                  ? `${UI_COPY.literatureSection.kicker.en} · ${UI_COPY.literatureSection.kicker.hi}`
                  : UI_COPY.literatureSection.kicker[uiLang]}
              </p>
              <h2
                id="literature-heading"
                className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold leading-[1.15] text-[#1F1A17] mb-3"
              >
                <DualText
                  text={UI_COPY.literatureSection.title}
                  mode={mode}
                  hiClassName="text-[0.82em] font-semibold text-[#4E443B] mt-1"
                />
              </h2>
              <p className={`text-[15px] leading-relaxed text-[#5C5248] ${isHi ? 'lang-hi' : ''}`}>
                <DualText
                  text={UI_COPY.literatureSection.subtitle}
                  mode={mode}
                  hiClassName="text-[0.92em] text-[#6E6256] mt-1"
                />
              </p>
            </div>

            <div
              role="tablist"
              aria-label="Filter sacred literature"
              className="flex items-center gap-1 p-1 bg-[#F2EDE4] rounded-sm shrink-0"
            >
              {(Object.keys(BOOK_TYPE_LABELS) as BookType[]).map((key) => {
                const active = bookType === key;
                return (
                  <button
                    key={key}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setBookType(key)}
                    className={`px-3.5 py-1.5 text-[12.5px] font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#FAF8F4] text-[#1F1A17] shadow-xs'
                        : 'text-[#5C5248] hover:text-[#1F1A17]'
                    }`}
                  >
                    {BOOK_TYPE_LABELS[key][uiLang]}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="divide-y divide-[#E5DDD0]">
            {filteredBooks.map((book) => (
              <div
                key={book.id}
                className="py-6 lg:py-7 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start"
              >
                <div className="lg:col-span-5">
                  <p className="text-[12px] text-[#6E6256] tabular-nums mb-1.5">
                    <span className="text-[#8C4A15] font-medium">
                      {BOOK_TYPE_LABELS[book.type][uiLang]}
                    </span>
                    <span className="mx-2" aria-hidden="true">·</span>
                    <span>{book.year}</span>
                  </p>
                  <h3 className="font-serif text-[1.45rem] font-semibold text-[#1F1A17] leading-snug">
                    {book.title}
                  </h3>
                  <p className="text-[13.5px] text-[#5C5248] mt-1">
                    {book.author} · {book.publisher[uiLang]}
                  </p>
                </div>

                <div className="lg:col-span-7">
                  <p className={`text-[14.5px] leading-[1.75] text-[#4E443B] mb-2 ${isHi ? 'lang-hi' : ''}`}>
                    <DualText
                      text={book.synopsis}
                      mode={mode}
                      hiClassName="text-[0.94em] text-[#5C5248] mt-1.5"
                    />
                  </p>
                  <p className="font-serif italic text-[14px] text-[#6E6256]">
                    <DualText
                      text={book.note}
                      mode={mode}
                      hiClassName="not-italic mt-0.5"
                    />
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DevotionGod Facebook Community & Personal Notebook */}
      <section
        id="community"
        aria-labelledby="community-heading"
        className="bg-[#1F1A17] text-[#FAF8F4]"
      >
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-20 lg:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: DevotionGod Facebook Community */}
          <div className="lg:col-span-6">
            <p className="text-[12px] font-medium tracking-[0.06em] text-[#DFAF7B] mb-3">
              {isBoth
                ? `${UI_COPY.communitySection.kicker.en} · ${UI_COPY.communitySection.kicker.hi}`
                : UI_COPY.communitySection.kicker[uiLang]}
            </p>
            <h2
              id="community-heading"
              className="font-serif text-[clamp(2rem,3.4vw,2.9rem)] font-semibold leading-[1.15] text-[#FAF8F4] mb-5"
            >
              <DualText
                text={UI_COPY.communitySection.title}
                mode={mode}
                hiClassName="text-[0.82em] text-[#DED4C7] mt-1.5"
              />
            </h2>
            <p className={`text-[15.5px] leading-[1.8] text-[#DED4C7] max-w-[54ch] mb-8 ${isHi ? 'lang-hi' : ''}`}>
              <DualText
                text={UI_COPY.communitySection.body}
                mode={mode}
                hiClassName="text-[0.94em] text-[#C9BDAE] mt-2"
              />
            </p>

            <a
              href={FACEBOOK_PAGE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#FAF8F4] text-[#1F1A17] hover:bg-[#DFAF7B] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DFAF7B]"
            >
              <span>{UI_COPY.communitySection.cta[uiLang]}</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <p className="mt-5 text-[12.5px] text-[#B8AC9D] break-all">
              facebook.com · DevotionGod
            </p>
          </div>

          {/* Right: Private Local Reflection Notebook */}
          <div className="lg:col-span-6 border-t lg:border-t-0 lg:border-l border-[#3A322C] pt-10 lg:pt-0 lg:pl-12">
            <h3 className="font-serif text-[1.6rem] font-semibold text-[#FAF8F4] mb-2">
              <DualText
                text={UI_COPY.communitySection.journalTitle}
                mode={mode}
                hiClassName="text-[0.82em] text-[#DED4C7] mt-1"
              />
            </h3>
            <p className={`text-[13.5px] leading-relaxed text-[#C9BDAE] mb-6 ${isHi ? 'lang-hi' : ''}`}>
              <DualText
                text={UI_COPY.communitySection.journalDesc}
                mode={mode}
                hiClassName="text-[0.92em] text-[#B8AC9D] mt-1"
              />
            </p>

            <form onSubmit={handleSubmit} className="space-y-3 mb-7">
              <label htmlFor="reflection-input" className="sr-only">
                {UI_COPY.communitySection.journalPlaceholder[uiLang]}
              </label>
              <textarea
                id="reflection-input"
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={UI_COPY.communitySection.journalPlaceholder[uiLang]}
                className="w-full bg-[#2B241E] border border-[#473D35] focus:border-[#DFAF7B] focus:outline-none text-[14.5px] text-[#FAF8F4] placeholder:text-[#9D9082] p-3.5 rounded-sm resize-none"
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  disabled={!draft.trim()}
                  className="px-4 py-2 text-[13px] font-medium bg-[#8C4A15] text-[#FAF8F4] hover:bg-[#A65A1D] disabled:opacity-45 rounded-sm transition-colors whitespace-nowrap shrink-0"
                >
                  {UI_COPY.communitySection.saveNote[uiLang]}
                </button>
              </div>
            </form>

            {notes.length === 0 ? (
              <p className="text-[13.5px] text-[#A89B8C] italic">
                {UI_COPY.communitySection.emptyNotes[uiLang]}
              </p>
            ) : (
              <ul className="divide-y divide-[#332B25] max-h-60 overflow-y-auto pr-1">
                {notes.map((note) => (
                  <li key={note.id} className="py-3.5 flex items-start justify-between gap-4">
                    <div>
                      <p className={`text-[14px] leading-relaxed text-[#EFE8DC] ${isHi ? 'lang-hi' : ''}`}>
                        {note.text}
                      </p>
                      <span className="text-[11.5px] text-[#9D9082] tabular-nums">
                        {note.createdAt}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onDeleteNote(note.id)}
                      aria-label={UI_COPY.communitySection.clearNote[uiLang]}
                      className="text-[#9D9082] hover:text-[#DFAF7B] p-1.5 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
