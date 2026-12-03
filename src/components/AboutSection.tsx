import { motion } from 'motion/react';
import { Phone, MapPin, Star } from 'lucide-react';
import { BUSINESS_INFO, WORKSHOP_IMAGE } from '../data/business';
import { formatTelHref } from '../utils/furniture';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-20 lg:py-28 bg-[#FAF9F6] text-[#1C1917] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-stretch">
          {/* Left Column: Craftsmanship Narrative */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-[#78716C] mb-3">
                <span>About Taj Furniture</span>
                <span aria-hidden="true">·</span>
                <span>Corlim, Old Goa</span>
              </div>

              <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight leading-tight text-[#1C1917] [text-wrap:balance]">
                Honest Joinery Crafted for Goan Homes
              </h2>

              <p className="mt-6 text-base text-[#44403C] leading-relaxed">
                Located in Ravalnath Nagar, Mangaddo, Corlim, Taj Furniture is a dedicated furniture manufacturer crafting residential woodwork designed to stand up to Goa&apos;s coastal warmth and monsoon humidity.
              </p>

              <p className="mt-4 text-base text-[#44403C] leading-relaxed">
                Rather than relying on flat-pack particle board, our joiners shape solid teakwood, Indian rosewood, and seasoned hardwoods using traditional mortise-and-tenon construction, clean proportions, and tactile hand-rubbed finishes.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E5E0D8] grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div>
                <div className="flex items-center gap-1.5 text-sm font-semibold text-[#1C1917]">
                  <Star className="w-4 h-4 text-[#8B5E34] fill-[#8B5E34]" aria-hidden="true" />
                  <span className="tabular-nums">{BUSINESS_INFO.googleRating} / 5</span>
                </div>
                <p className="mt-1 text-xs text-[#78716C]">Verified Google Maps Rating</p>
              </div>

              <div>
                <a
                  href={formatTelHref(BUSINESS_INFO.phoneDisplay)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#8B5E34] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#8B5E34]" aria-hidden="true" />
                  <span>{BUSINESS_INFO.phoneDisplay}</span>
                </a>
                <p className="mt-1 text-xs text-[#78716C]">Direct Workshop Desk</p>
              </div>

              <div>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1C1917] hover:text-[#8B5E34] transition-colors"
                >
                  <MapPin className="w-4 h-4 text-[#8B5E34]" aria-hidden="true" />
                  <span>Corlim, Goa</span>
                </a>
                <p className="mt-1 text-xs text-[#78716C]">{BUSINESS_INFO.hoursDisplay}</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Stretched Documentary Workshop Image */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="h-full min-h-[320px] rounded-xl overflow-hidden border border-[#E5E0D8] bg-[#F3F1ED]">
              <ResilientImage
                src={WORKSHOP_IMAGE.src}
                alt={WORKSHOP_IMAGE.alt}
                className="w-full h-full object-cover aspect-[4/3] lg:aspect-auto"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
