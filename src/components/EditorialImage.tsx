import {useState} from 'react';

interface EditorialImageProps {
  src: string;
  alt: string;
  className?: string;
  containerClassName?: string;
  caption?: string;
  aspectClass?: string;
  fallbackTitle?: string;
}

export function EditorialImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  caption,
  aspectClass = 'aspect-[4/3]',
  fallbackTitle = 'भारत 101 XTRAORDINAIRES',
}: EditorialImageProps) {
  const [hasError, setHasError] = useState(false);

  return (
    <figure className={`m-0 ${containerClassName}`}>
      <div
        className={`relative overflow-hidden bg-[#102A50] border border-[#102A50]/12 ${aspectClass}`}
      >
        {!hasError ? (
          <img
            src={src}
            alt={alt}
            referrerPolicy="no-referrer"
            onError={() => setHasError(true)}
            className={`w-full h-full object-cover ${className}`}
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#102A50]">
            <div className="w-10 h-px bg-[#B38A4A] mb-4" aria-hidden="true" />
            <p className="font-serif text-lg tracking-tight text-[#FFFFFF]">{fallbackTitle}</p>
            <p className="text-xs tracking-[0.2em] uppercase text-[#B38A4A] mt-2">
              2027 EDITION ARCHIVE
            </p>
            <div className="w-10 h-px bg-[#B38A4A] mt-4" aria-hidden="true" />
          </div>
        )}
      </div>
      {caption && (
        <figcaption className="mt-3 text-xs font-serif italic text-[#475569] leading-relaxed">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
