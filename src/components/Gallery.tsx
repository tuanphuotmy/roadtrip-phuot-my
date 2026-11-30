import { useEffect, useState } from 'react';
import { Media } from './Media';
import { Icon } from './Icon';
import { MEDIA, photoLabel, type MediaKey } from '../data/media';
import { asset } from '../data/asset';

// Lưới ảnh của một album; bấm ảnh để xem lớn, vuốt/bấm mũi tên để chuyển, Esc để đóng.
export function Gallery({ photos }: { photos: MediaKey[] }) {
  const [open, setOpen] = useState<number | null>(null);
  const go = (d: number) => setOpen((n) => (n === null ? n : (n + d + photos.length) % photos.length));

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') go(1);
      if (e.key === 'ArrowLeft') go(-1);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', onKey); document.body.style.overflow = ''; };
  });

  const cur = open === null ? null : MEDIA[photos[open]];
  let startX = 0;

  return (
    <>
      <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
        {photos.map((k, n) => (
          <button key={k} type="button" onClick={() => setOpen(n)} aria-label={`Xem lớn: ${MEDIA[k].alt}`}
            className={`overflow-hidden rounded-lg ${n === 0 ? 'col-span-2 row-span-2' : ''}`}>
            <Media k={k} className={`w-full transition hover:scale-[1.02] ${n === 0 ? 'h-60 lg:h-full lg:min-h-[340px]' : 'h-36 lg:h-44'}`} sizes="(max-width: 1024px) 50vw, 300px" />
          </button>
        ))}
      </div>
      {cur && cur.kind === 'photo' && open !== null && (
        <div role="dialog" aria-modal="true" aria-label={cur.alt} className="fixed inset-0 z-[60] flex flex-col bg-black/95"
          onTouchStart={(e) => { startX = e.touches[0].clientX; }}
          onTouchEnd={(e) => { const dx = e.changedTouches[0].clientX - startX; if (Math.abs(dx) > 50) go(dx < 0 ? 1 : -1); }}>
          <div className="flex items-center justify-between px-2 text-cream">
            <span className="px-2 text-sm">{open + 1}/{photos.length} · {photoLabel(cur.caption)}</span>
            <button type="button" onClick={() => setOpen(null)} aria-label="Đóng" className="flex h-12 w-12 items-center justify-center"><Icon name="close" size={26} /></button>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center">
            <img src={asset(`media/${cur.file}.webp`)} alt={cur.alt} className="max-h-full max-w-full object-contain" />
            <button type="button" onClick={() => go(-1)} aria-label="Ảnh trước" className="absolute left-1 flex h-12 w-12 items-center justify-center rounded-full bg-navy/70 text-2xl text-cream">‹</button>
            <button type="button" onClick={() => go(1)} aria-label="Ảnh sau" className="absolute right-1 flex h-12 w-12 items-center justify-center rounded-full bg-navy/70 text-2xl text-cream">›</button>
          </div>
          <p className="px-4 py-3 text-center text-sm text-cream/90">{cur.alt}</p>
        </div>
      )}
    </>
  );
}
