import type { LocalizedText, ReadingMode } from '../types';

interface LanguageSwitchProps {
  mode: ReadingMode;
  onChange: (mode: ReadingMode) => void;
  size?: 'sm' | 'md';
  variant?: 'light' | 'subtle';
}

const MODE_OPTIONS: Array<{ id: ReadingMode; label: string }> = [
  { id: 'en', label: 'English' },
  { id: 'hi', label: 'हिन्दी' },
  { id: 'both', label: 'Both · दोनों' },
];

export function LanguageSwitch({
  mode,
  onChange,
  size = 'sm',
  variant = 'light',
}: LanguageSwitchProps) {
  const containerBg = variant === 'subtle' ? 'bg-[#EBE4D8]' : 'bg-[#F2EDE4]';
  const paddingClass = size === 'md' ? 'px-3.5 py-1.5 text-[13px]' : 'px-2.5 py-1 text-[12px]';

  return (
    <div
      role="group"
      aria-label="Reading language version"
      className={`inline-flex items-center gap-0.5 p-1 rounded-sm ${containerBg} shrink-0`}
    >
      {MODE_OPTIONS.map((opt) => {
        const active = mode === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => onChange(opt.id)}
            aria-pressed={active}
            className={`${paddingClass} font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C4A15] ${
              active
                ? 'bg-[#FAF8F4] text-[#1F1A17] shadow-xs'
                : 'text-[#5C5248] hover:text-[#1F1A17]'
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Helper to return single-line text for controls/tabs/labels in active ReadingMode.
 */
export function pickText(text: LocalizedText, mode: ReadingMode): string {
  if (mode === 'hi') return text.hi;
  if (mode === 'both') return `${text.en} / ${text.hi}`;
  return text.en;
}

/**
 * Renders a localized text block in English, Hindi, or stacked bilingual (English + Hindi) mode.
 */
export function DualText({
  text,
  mode,
  as: Tag = 'span',
  className = '',
  hiClassName = '',
}: {
  text: LocalizedText;
  mode: ReadingMode;
  as?: 'span' | 'p' | 'div';
  className?: string;
  hiClassName?: string;
}) {
  if (mode === 'en') {
    return <Tag className={className}>{text.en}</Tag>;
  }
  if (mode === 'hi') {
    return <Tag className={`${className} lang-hi`}>{text.hi}</Tag>;
  }
  return (
    <span className="block">
      <span className={`block ${className}`}>{text.en}</span>
      <span
        lang="hi"
        className={`block lang-hi mt-1 opacity-85 ${hiClassName || className}`}
      >
        {text.hi}
      </span>
    </span>
  );
}
