import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/business';
import { ResilientImage } from './ResilientImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_ITEMS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? GALLERY_ITEMS[activeIndex] : null;

  return (
    <section id="gallery" className="py-20 lg:py-28 bg-[#F3F1ED] text-[#1C1917] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12">
          <div className="flex items-center gap-2 text-xs font-medium text-[#78716C] mb-3">
            <span>Interior & Workshop Gallery</span>
            <span aria-hidden="true">·</span>
            <span>Selected Works</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            Woodwork in Residential & Coastal Spaces
          </h2>
          <p className="mt-3 text-base text-[#44403C] leading-relaxed">
            Explore completed living rooms, fitted wardrobes, dining rooms, and workshop joinery crafted by Taj Furniture.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_ITEMS.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open gallery view: ${item.title}`}
              className="group text-left bg-[#FAF9F6] rounded-xl border border-[#E5E0D8] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
                <ResilientImage
                  src={item.image}
                  alt={item.imageAlt}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-3 right-3 w-9 h-9 rounded-lg bg-black/60 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-150"
                >
                  <Expand className="w-4 h-4" />
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-center gap-2 text-xs text-[#78716C] mb-1">
                  <span>{item.category}</span>
                  <span aria-hidden="true">·</span>
                  <span>{item.location}</span>
                </div>
                <h3 className="font-display text-lg font-medium text-[#1C1917]">
                  {item.title}
                </h3>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Interactive Lightbox */}
      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="gallery-lightbox-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-8 bg-black/85 backdrop-blur-xs"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl bg-[#1C1917] text-white rounded-xl border border-white/15 overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/10">
              <div>
                <p className="text-xs text-[#D6CEC2]">
                  {activeItem.category} · {activeItem.location}
                </p>
                <h3 id="gallery-lightbox-title" className="font-display text-lg font-medium">
                  {activeItem.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close gallery lightbox"
                className="w-10 h-10 rounded-lg text-white/80 hover:text-white hover:bg-white/10 flex items-center justify-center transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="relative bg-black aspect-[16/10] max-h-[65vh] w-full flex items-center justify-center">
              <ResilientImage
                src={activeItem.image}
                alt={activeItem.imageAlt}
                className="w-full h-full object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setActiveIndex(
                    (activeIndex - 1 + GALLERY_ITEMS.length) % GALLERY_ITEMS.length
                  )
                }
                aria-label="Previous gallery image"
                className="absolute left-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveIndex((activeIndex + 1) % GALLERY_ITEMS.length)
                }
                aria-label="Next gallery image"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-11 h-11 rounded-lg bg-black/60 text-white hover:bg-black/80 flex items-center justify-center transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            <div className="px-5 py-4 flex items-center justify-between gap-4 text-xs sm:text-sm text-[#D6CEC2] border-t border-white/10">
              <p>{activeItem.caption}</p>
              <span className="tabular-nums shrink-0 text-white/70">
                {activeIndex + 1} / {GALLERY_ITEMS.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
