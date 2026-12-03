import { useState } from 'react';
import { Armchair } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
}

export function ResilientImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EDE7DD] via-[#E3DAD0] to-[#D6C9B8] text-[#5C4A38] p-6 text-center ${className}`}
      >
        <Armchair className="w-8 h-8 mb-2 opacity-60" strokeWidth={1.5} aria-hidden="true" />
        <span className="text-xs font-medium tracking-wide max-w-[22ch] opacity-80">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
