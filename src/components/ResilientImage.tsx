import { useState } from 'react';
import { Flame } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  cropEdge?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  cropEdge = false,
}: ResilientImageProps) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#EFE8DC] text-[#6E5E4E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Flame className="w-7 h-7 stroke-[1.5] text-[#8C4A15] mb-2" aria-hidden="true" />
        {fallbackTitle && (
          <p className="font-serif text-lg text-[#1F1A17] leading-snug max-w-[22ch]">
            {fallbackTitle}
          </p>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${cropEdge ? 'scale-[1.05]' : ''} ${className}`}
    />
  );
}
