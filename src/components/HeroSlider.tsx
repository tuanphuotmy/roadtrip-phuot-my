import { useEffect, useState } from 'react';
import { Media } from './Media';
import { MEDIA, photoLabel, type MediaKey } from '../data/media';

// Ảnh đầu trang tự chuyển (mờ dần), mỗi ảnh 4,5 giây.
// Dừng khi rê chuột/chạm vào, khi tab ẩn, và khi người xem đã bật "giảm chuyển động".
const INTERVAL = 4500;

export function HeroSlider({ slides, className = '', onIndex }: { slides: readonly MediaKey[]; className?: string; onIndex?: (k: MediaKey) => void }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { onIndex?.(slides[i]); }, [i, slides, onIndex]);

  useEffect(() => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || paused || slides.length < 2) return;
    const t = window.setInterval(() => {
      if (!document.hidden) setI((n) => (n + 1) % slides.length);
    }, INTERVAL);
    return () => window.clearInterval(t);
  }, [paused, slides.length]);

  const cap = (k: MediaKey) => {
    const m = MEDIA[k];
    return m.kind === 'photo' ? photoLabel(m.caption) : '';
  };

  return (
    <div
      className={`relative overflow-hidden bg-navy ${className}`}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      aria-roledescription="carousel"
      aria-label="Ảnh các đoàn Roadtrip Caravan Phượt Mỹ"
    >
      {slides.map((k, n) => (
        <div
          key={k}
          className={`absolute inset-0 transition-opacity duration-1000 motion-reduce:transition-none ${n === i ? 'opacity-100' : 'opacity-0'}`}
          aria-hidden={n !== i}
        >
          <Media k={k} priority={n === 0} className="h-full w-full" sizes="100vw" />
        </div>
      ))}
      {cap(slides[i]) && <span className="absolute bottom-11 left-2 max-w-[94%] rounded bg-navy/80 px-2 py-0.5 text-[11px] leading-4 text-cream sm:hidden">{cap(slides[i])}</span>}
      <div className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-navy/70 to-transparent px-3 pb-1 pt-6 lg:left-auto lg:bg-none lg:pr-6">
        {cap(slides[i]) ? <span className="hidden rounded bg-navy/80 px-2 py-0.5 text-xs text-cream sm:inline">{cap(slides[i])}</span> : <span />}
        <div className="flex">
          {slides.map((k, n) => (
            <button
              key={k}
              type="button"
              onClick={() => { setI(n); setPaused(true); }}
              aria-label={`Xem ảnh ${n + 1}`}
              aria-current={n === i}
              className="flex h-11 w-9 items-center justify-center"
            >
              <span className={`block h-2.5 rounded-full transition-all ${n === i ? 'w-6 bg-cream' : 'w-2.5 bg-cream/55'}`} />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
