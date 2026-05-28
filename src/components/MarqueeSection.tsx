import { useEffect, useRef, useState } from 'react';

const IMAGES = [
  '/Forge.png',
  '/Forge1.png',
  '/Forge2.png',
  '/lawlab.png',
  '/lawlab1.png',
  '/lawlab2.png',
  '/notch-hero.png',
  '/notch-mockup.png',
  '/notch-pricing.png',
  '/resumeiq-hero.png',
  '/resumeiq-feedback.png',
  '/resumeiq-score.png',
];

// Split the 12 local screenshots evenly
const ROW_ONE = IMAGES.slice(0, 6);
const ROW_TWO = IMAGES.slice(6);

// Triple the arrays for seamless looping appearance
const tripled = (arr: string[]) => [...arr, ...arr, ...arr];

interface RowProps {
  images: string[];
  offset: number;
  direction: 'left' | 'right';
}

const Row = ({ images, offset, direction }: RowProps) => {
  const translate =
    direction === 'right' ? offset - 200 : -(offset - 200);

  return (
    <div className="flex gap-3" style={{ willChange: 'transform', transform: `translateX(${translate}px)` }}>
      {tripled(images).map((src, i) => (
        <div
          key={i}
          className="shrink-0 overflow-hidden rounded-2xl border border-white/5"
          style={{ width: 420, height: 270 }}
        >
          <img
            src={src}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-105 clickable"
            draggable={false}
          />
        </div>
      ))}
    </div>
  );
};

const MarqueeSection = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;
      const sectionTop = sectionRef.current.getBoundingClientRect().top + window.scrollY;
      const raw = (window.scrollY - sectionTop + window.innerHeight) * 0.3;
      setOffset(raw);
    };

    handleScroll(); // initialize
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full overflow-hidden bg-[#0C0C0C] pt-24 sm:pt-32 md:pt-40 pb-10 z-20"
    >
      <div className="flex flex-col gap-3">
        <Row images={ROW_ONE} offset={offset} direction="right" />
        <Row images={ROW_TWO} offset={offset} direction="left" />
      </div>
    </section>
  );
};

export default MarqueeSection;
