export type Language = 'en' | 'hi';
export type ReadingMode = 'en' | 'hi' | 'both';

export interface LocalizedText {
  en: string;
  hi: string;
}

export interface ChapterFact {
  label: LocalizedText;
  value: LocalizedText;
}

export interface ChapterPlate {
  src: string;
  alt: LocalizedText;
  figureNumber: string;
  caption: LocalizedText;
  cropEdge?: boolean;
}

export interface BiographyChapter {
  id: string;
  number: string;
  period: LocalizedText;
  title: LocalizedText;
  subtitle: LocalizedText;
  location: LocalizedText;
  paragraphs: {
    en: string[];
    hi: string[];
  };
  pullQuote?: {
    text: LocalizedText;
    source: LocalizedText;
  };
  facts: ChapterFact[];
  footnote: LocalizedText;
  plate?: ChapterPlate;
}

export type TeachingTheme = 'all' | 'love' | 'service' | 'faith' | 'surrender';

export interface TeachingItem {
  id: string;
  theme: Exclude<TeachingTheme, 'all'>;
  quote: LocalizedText;
  context: LocalizedText;
  source: LocalizedText;
}

export type LeelaCategory = 'all' | 'grace' | 'protection' | 'kainchi' | 'devotion';

export interface LeelaItem {
  id: string;
  category: Exclude<LeelaCategory, 'all'>;
  title: LocalizedText;
  location: LocalizedText;
  era: LocalizedText;
  summary: LocalizedText;
  story: {
    en: string[];
    hi: string[];
  };
  source: LocalizedText;
  image?: {
    src: string;
    alt: LocalizedText;
    caption: LocalizedText;
  };
  featured?: boolean;
}

export interface AshramItem {
  id: string;
  name: LocalizedText;
  location: LocalizedText;
  established: string;
  region: LocalizedText;
  darshanHours: LocalizedText;
  bestSeason: LocalizedText;
  nearestTransit: LocalizedText;
  overview: LocalizedText;
  etiquette: {
    en: string[];
    hi: string[];
  };
}

export type BookType = 'all' | 'biography' | 'memoir' | 'teachings';

export interface LiteratureItem {
  id: string;
  title: string;
  author: string;
  year: string;
  type: Exclude<BookType, 'all'>;
  publisher: LocalizedText;
  synopsis: LocalizedText;
  note: LocalizedText;
}

export interface ReflectionNote {
  id: string;
  text: string;
  createdAt: string;
  tag?: string;
}
