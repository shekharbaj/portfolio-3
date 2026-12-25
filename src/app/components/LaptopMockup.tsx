import { ImageWithFallback } from './ImageWithFallback';

interface LaptopMockupProps {
  src: string;
  alt: string;
  screenClassName?: string;
  className?: string;
}

/** Places a project screenshot inside the supplied transparent laptop template. */
export function LaptopMockup({ src, alt, screenClassName = '', className = '' }: LaptopMockupProps) {
  return (
    <div className={`relative aspect-[2101/1241] w-full ${className}`}>
      <img
        src="/laptop_realistic-Photoroom.png"
        alt=""
        aria-hidden="true"
        className="absolute inset-0 h-full w-full object-contain"
      />
      <div
        className="absolute overflow-hidden"
        style={{
          left: '12.1%',
          top: '8.5%',
          width: '76.1%',
          height: '85%',
        }}
      >
        <ImageWithFallback
          src={src}
          alt={alt}
          className={`h-full w-full object-cover ${screenClassName}`}
        />
      </div>
    </div>
  );
}
