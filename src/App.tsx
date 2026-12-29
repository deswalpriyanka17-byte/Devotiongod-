import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { AshramsSection } from './components/AshramsSection';
import { BiographySection } from './components/BiographySection';
import { Header } from './components/Header';
import { DualText, LanguageSwitch } from './components/LanguageSwitch';
import { LeelasSection } from './components/LeelasSection';
import { LiteratureAndCommunity } from './components/LiteratureAndCommunity';
import { ResilientImage } from './components/ResilientImage';
import { TeachingsSection } from './components/TeachingsSection';
import {
  BIOGRAPHY_CHAPTERS,
  FACEBOOK_PAGE_URL,
  MEDIA,
  UI_COPY,
} from './data/content';
import type { Language, ReadingMode, ReflectionNote } from './types';

const STORAGE_KEYS = {
  lang: 'devotiongod_lang',
  bookmarks: 'devotiongod_bookmarks',
  savedQuotes: 'devotiongod_saved_quotes',
  notes: 'devotiongod_notes',
  fontScale: 'devotiongod_font_scale',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function getInitialMode(): ReadingMode {
  try {
    const param = new URLSearchParams(window.location.search).get('lang');
    if (param === 'hi' || param === 'en' || param === 'both') return param;
  } catch {
    // Ignore URL errors
  }
  const stored = readStorage<string>(STORAGE_KEYS.lang, 'both');
  if (stored === 'hi' || stored === 'en' || stored === 'both') return stored;
  return 'both';
}

export default function App() {
  const [mode, setMode] = useState<ReadingMode>(getInitialMode);
  const [bookmarkedChapters, setBookmarkedChapters] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.bookmarks, [])
  );
  const [savedQuoteIds, setSavedQuoteIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.savedQuotes, [])
  );
  const [notes, setNotes] = useState<ReflectionNote[]>(() =>
    readStorage<ReflectionNote[]>(STORAGE_KEYS.notes, [])
  );
  const [fontScale, setFontScale] = useState<number>(() =>
    readStorage<number>(STORAGE_KEYS.fontScale, 1)
  );
  const [activeSection, setActiveSection] = useState<string>('biography');
  const [activeChapterId, setActiveChapterId] = useState<string>(
    BIOGRAPHY_CHAPTERS[0].id
  );

  const uiLang: Language = mode === 'hi' ? 'hi' : 'en';
  const isHi = mode === 'hi';
  const isBoth = mode === 'both';

  useEffect(() => {
    document.documentElement.lang = mode === 'hi' ? 'hi' : 'en';
    try {
      window.localStorage.setItem(STORAGE_KEYS.lang, JSON.stringify(mode));
      const url = new URL(window.location.href);
      url.searchParams.set('lang', mode);
      window.history.replaceState({}, '', url.toString());
    } catch {
      // Ignore storage or history errors in private contexts
    }
  }, [mode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.bookmarks,
        JSON.stringify(bookmarkedChapters)
      );
    } catch {
      // Ignore
    }
  }, [bookmarkedChapters]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.savedQuotes,
        JSON.stringify(savedQuoteIds)
      );
    } catch {
      // Ignore
    }
  }, [savedQuoteIds]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.notes, JSON.stringify(notes));
    } catch {
      // Ignore
    }
  }, [notes]);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        STORAGE_KEYS.fontScale,
        JSON.stringify(fontScale)
      );
    } catch {
      // Ignore
    }
  }, [fontScale]);

  // Track active navigation section & biography chapter while scrolling
  useEffect(() => {
    const sectionIds = ['biography', 'teachings', 'leelas', 'ashrams', 'literature'];
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.05, 0.2, 0.4] }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) sectionObserver.observe(el);
    });

    const chapterObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveChapterId(visible[0].target.id.replace('chapter-', ''));
        }
      },
      { rootMargin: '-20% 0px -60% 0px', threshold: [0.1, 0.35] }
    );

    BIOGRAPHY_CHAPTERS.forEach((ch) => {
      const el = document.getElementById(`chapter-${ch.id}`);
      if (el) chapterObserver.observe(el);
    });

    return () => {
      sectionObserver.disconnect();
      chapterObserver.disconnect();
    };
  }, []);

  const handleToggleBookmark = (id: string) => {
    setBookmarkedChapters((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleToggleSaveQuote = (id: string) => {
    setSavedQuoteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAdjustFontScale = (delta: number) => {
    setFontScale((prev) => Math.max(0, Math.min(2, prev + delta)));
  };

  const handleAddNote = (text: string) => {
    const formattedDate = new Intl.DateTimeFormat(isHi ? 'hi-IN' : 'en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date());

    setNotes((prev) => [
      {
        id: `${Date.now()}`,
        text,
        createdAt: formattedDate,
      },
      ...prev,
    ]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prev) => prev.filter((note) => note.id !== id));
  };

  return (
    <div id="top" className="min-h-screen bg-[#FAF8F4] text-[#1F1A17] flex flex-col">
      <Header mode={mode} onModeChange={setMode} activeSection={activeSection} />

      <main className="flex-1">
        {/* Institutional Split Hero */}
        <section
          aria-labelledby="hero-heading"
          className="border-b border-[#E5DDD0] bg-[#FAF8F4]"
        >
          <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-12 lg:py-20">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              {/* Left Editorial Title Column */}
              <div className="lg:col-span-6 flex flex-col justify-between">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.05em] text-[#8C4A15] mb-5">
                    {isBoth
                      ? `${UI_COPY.hero.kicker.en}`
                      : UI_COPY.hero.kicker[uiLang]}
                  </p>

                  <h1
                    id="hero-heading"
                    className={`font-serif text-[clamp(2.35rem,4.2vw,3.75rem)] font-semibold leading-[1.08] tracking-[-0.015em] text-[#1F1A17] mb-5 ${
                      isHi ? 'lang-hi leading-[1.18]' : ''
                    }`}
                  >
                    <DualText
                      text={UI_COPY.hero.title}
                      mode={mode}
                      hiClassName="text-[0.68em] leading-[1.28] font-semibold text-[#4E443B] mt-2"
                    />
                  </h1>

                  <p
                    className={`font-serif italic text-[clamp(1.18rem,1.7vw,1.42rem)] leading-[1.45] text-[#6E390F] mb-5 max-w-[46ch] ${
                      isHi ? 'lang-hi not-italic' : ''
                    }`}
                  >
                    <DualText
                      text={UI_COPY.hero.subtitle}
                      mode={mode}
                      hiClassName="not-italic text-[0.92em] text-[#8C4A15] mt-1.5"
                    />
                  </p>

                  <p
                    className={`text-[15.5px] leading-[1.8] text-[#4E443B] max-w-[54ch] mb-8 ${
                      isHi ? 'lang-hi' : ''
                    }`}
                  >
                    <DualText
                      text={UI_COPY.hero.intro}
                      mode={mode}
                      hiClassName="text-[0.94em] text-[#5C5248] mt-2"
                    />
                  </p>
                </div>

                {/* Single Primary CTA + Secondary Link + Direct Version Picker */}
                <div className="space-y-5 pt-2">
                  <div className="flex flex-wrap items-center gap-5">
                    <a
                      href="#biography"
                      className="inline-flex items-center gap-2 px-6 py-3 text-[14px] font-medium bg-[#1F1A17] text-[#FAF8F4] hover:bg-[#8C4A15] rounded-sm transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15]"
                    >
                      <span>{UI_COPY.hero.readBio[uiLang]}</span>
                      <ArrowDown className="w-4 h-4" aria-hidden="true" />
                    </a>

                    <a
                      href="#teachings"
                      className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5C5248] hover:text-[#1F1A17] border-b border-[#C7BBA9] hover:border-[#1F1A17] pb-0.5 transition-colors whitespace-nowrap shrink-0"
                    >
                      <span>{UI_COPY.hero.exploreTeachings[uiLang]}</span>
                    </a>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <span className="text-[12px] text-[#6E6256]">
                      {isHi ? 'संस्करण चुनें:' : 'Choose version:'}
                    </span>
                    <LanguageSwitch mode={mode} onChange={setMode} size="md" />
                  </div>
                </div>
              </div>

              {/* Right Focal Editorial Photography */}
              <figure className="lg:col-span-6 flex flex-col">
                <div className="relative overflow-hidden bg-[#EFE8DC] flex-1 min-h-[280px] aspect-[16/10] lg:aspect-auto">
                  <ResilientImage
                    src={MEDIA.heroKainchi}
                    alt={
                      isHi
                        ? 'कैंची धाम की शांत हिमालयी घाटी और मंदिर प्रांगण'
                        : 'Tranquil Himalayan valley temple shrine beside a misty mountain river inspired by Kainchi Dham'
                    }
                    fallbackTitle="Kainchi Dham Sanctuary"
                    className="w-full h-full object-cover"
                  />
                </div>
                <figcaption className="mt-3 font-serif italic text-[13px] leading-relaxed text-[#5C5248]">
                  <DualText
                    text={UI_COPY.hero.heroCaption}
                    mode={mode}
                    hiClassName="not-italic text-[0.94em] mt-1"
                  />
                </figcaption>
              </figure>
            </div>
          </div>

          {/* Full-Width Operational Utility Ribbon */}
          <div className="border-t border-[#E5DDD0] bg-[#F2EDE4]">
            <dl className="max-w-[1240px] mx-auto px-6 lg:px-10 py-5 grid grid-cols-2 lg:grid-cols-4 gap-6">
              {UI_COPY.hero.ribbon.map((item, idx) => (
                <div key={idx} className="flex flex-col gap-0.5">
                  <dt className="text-[11.5px] font-medium tracking-[0.04em] text-[#6E6256]">
                    {isBoth ? `${item.label.en} / ${item.label.hi}` : item.label[uiLang]}
                  </dt>
                  <dd className={`text-[14px] font-medium text-[#1F1A17] tabular-nums ${isHi ? 'lang-hi' : ''}`}>
                    <DualText
                      text={item.value}
                      mode={mode}
                      hiClassName="text-[0.9em] font-normal text-[#4E443B] mt-0.5"
                    />
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Sacred Biography Long-Form Canvas */}
        <BiographySection
          mode={mode}
          activeChapterId={activeChapterId}
          onSelectChapter={setActiveChapterId}
          bookmarkedChapters={bookmarkedChapters}
          onToggleBookmark={handleToggleBookmark}
          fontScale={fontScale}
          onAdjustFontScale={handleAdjustFontScale}
        />

        {/* Core Teachings & Interactive Quote Reflection */}
        <TeachingsSection
          mode={mode}
          savedQuoteIds={savedQuoteIds}
          onToggleSaveQuote={handleToggleSaveQuote}
        />

        {/* Eyewitness Leelas */}
        <LeelasSection mode={mode} />

        {/* Sacred Ashrams & Pilgrimage Index */}
        <AshramsSection mode={mode} />

        {/* Sacred Literature & DevotionGod Community */}
        <LiteratureAndCommunity
          mode={mode}
          notes={notes}
          onAddNote={handleAddNote}
          onDeleteNote={handleDeleteNote}
        />
      </main>

      {/* Quiet Museum-Grade Footer */}
      <footer className="bg-[#FAF8F4] border-t border-[#E5DDD0]">
        <div className="max-w-[1240px] mx-auto px-6 lg:px-10 py-14">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-[#E5DDD0]">
            <div className="md:col-span-5">
              <p className="font-serif text-[1.6rem] font-semibold text-[#1F1A17] mb-3">
                {UI_COPY.brand}
              </p>
              <p className={`text-[13.5px] leading-[1.75] text-[#5C5248] max-w-[46ch] ${isHi ? 'lang-hi' : ''}`}>
                <DualText
                  text={UI_COPY.footer.disclaimer}
                  mode={mode}
                  hiClassName="text-[0.94em] text-[#6E6256] mt-2"
                />
              </p>
            </div>

            <div className="md:col-span-4">
              <p className="text-[12px] font-medium tracking-[0.05em] text-[#8C4A15] mb-3">
                {isHi ? 'अभिलेखागार अनुभाग' : 'Archive Sections'}
              </p>
              <ul className="grid grid-cols-2 gap-y-2.5 gap-x-4 text-[13.5px] text-[#4E443B]">
                <li>
                  <a href="#biography" className="hover:text-[#8C4A15] transition-colors">
                    {UI_COPY.nav.biography[uiLang]}
                  </a>
                </li>
                <li>
                  <a href="#teachings" className="hover:text-[#8C4A15] transition-colors">
                    {UI_COPY.nav.teachings[uiLang]}
                  </a>
                </li>
                <li>
                  <a href="#leelas" className="hover:text-[#8C4A15] transition-colors">
                    {UI_COPY.nav.leelas[uiLang]}
                  </a>
                </li>
                <li>
                  <a href="#ashrams" className="hover:text-[#8C4A15] transition-colors">
                    {UI_COPY.nav.ashrams[uiLang]}
                  </a>
                </li>
                <li>
                  <a href="#literature" className="hover:text-[#8C4A15] transition-colors">
                    {UI_COPY.nav.literature[uiLang]}
                  </a>
                </li>
                <li>
                  <a href="#community" className="hover:text-[#8C4A15] transition-colors">
                    {isHi ? 'चिंतन डायरी' : 'Notebook'}
                  </a>
                </li>
              </ul>
            </div>

            <div className="md:col-span-3 flex flex-col items-start gap-3">
              <p className="text-[12px] font-medium tracking-[0.05em] text-[#8C4A15]">
                {isHi ? 'समुदाय एवं भाषा' : 'Community & Language'}
              </p>
              <a
                href={FACEBOOK_PAGE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#1F1A17] hover:text-[#8C4A15] transition-colors"
              >
                <span>Facebook · DevotionGod</span>
                <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
              <div className="pt-1">
                <LanguageSwitch mode={mode} onChange={setMode} size="sm" />
              </div>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-[12.5px] text-[#6E6256]">
            <p>{UI_COPY.footer.rights[uiLang]}</p>
            <p className="tabular-nums">
              {bookmarkedChapters.length > 0 || savedQuoteIds.length > 0
                ? isHi
                  ? `सहेजे गए अध्याय: ${bookmarkedChapters.length} · सहेजे गए उपदेश: ${savedQuoteIds.length}`
                  : `Saved chapters: ${bookmarkedChapters.length} · Saved teachings: ${savedQuoteIds.length}`
                : isHi
                ? 'स्वतंत्र भक्ति अभिलेखागार · कोई दान नहीं लिया जाता'
                : 'Independent archive · No donations accepted'}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
