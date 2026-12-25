import { ImageWithFallback } from './ImageWithFallback';

interface PhoneMockupProps {
  src: string;
  alt: string;
  className?: string;
}

/** A compact iPhone-style device shell for mobile project previews. */
export function PhoneMockup({ src, alt, className = '' }: PhoneMockupProps) {
  return (
    <div className={`relative aspect-[9/19] rounded-[2.2rem] border-[6px] border-[#111827] bg-[#111827] p-[3px] shadow-2xl ${className}`}>
      <span className="absolute -left-[8px] top-[28%] h-8 w-[3px] rounded-l-full bg-[#374151]" aria-hidden="true" />
      <span className="absolute -left-[8px] top-[42%] h-12 w-[3px] rounded-l-full bg-[#374151]" aria-hidden="true" />
      <span className="absolute -right-[8px] top-[35%] h-14 w-[3px] rounded-r-full bg-[#374151]" aria-hidden="true" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.8rem] bg-white">
        <div className="absolute left-1/2 top-1.5 z-20 h-4 w-[42%] -translate-x-1/2 rounded-full bg-[#111827]" aria-hidden="true" />
        <ImageWithFallback src={src} alt={alt} className="h-full w-full object-cover" />
      </div>
    </div>
  );
}
