import { ImageWithFallback } from './ImageWithFallback';

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
}

/** A compact iPhone-style device shell for mobile project previews. */
export function PhoneMockup({ src, alt, className = '' }: PhoneMockupProps) {
  return (
    <div className={`relative aspect-[736/1407] overflow-visible ${className}`}>
      <div
        className="absolute overflow-hidden"
        style={{
          left: '7.5%',
          top: '2.6%',
          width: '85%',
          height: '94.5%',
          borderRadius: '12%'
        }}
      >
        <ImageWithFallback src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
      <img
        src="/iphone.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain"
      />
    </div>
  );
}
