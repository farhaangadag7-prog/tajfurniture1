import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowRight, MessageCircle } from 'lucide-react';
import { BUSINESS_INFO, HERO_IMAGE } from '../data/business';
import { buildWhatsAppUrl } from '../utils/furniture';
import { ResilientImage } from './ResilientImage';

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  // Subtle compositor-only parallax on the architectural showroom photograph
  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.03, 1.1]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.2]);

  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.phoneDigits,
    'Hello Taj Furniture, I visited your website and would like to enquire about custom solid wood furniture.'
  );

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative min-h-[92vh] lg:min-h-screen flex items-end overflow-hidden bg-[#1C1917] text-white"
    >
      {/* Parallax Background Photograph */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="absolute inset-0 will-change-transform"
        aria-hidden="true"
      >
        <ResilientImage
          src={HERO_IMAGE.src}
          alt={HERO_IMAGE.alt}
          loading="eager"
          className="w-full h-full object-cover object-center"
        />
      </motion.div>

      {/* Measured contrast scrim for 4.5:1+ legibility across all screen sizes */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#120F0D]/95 via-[#120F0D]/60 to-[#120F0D]/40"
      />

      {/* Editorial Foreground Content */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-10 w-full max-w-7xl mx-auto px-5 sm:px-8 pt-28 pb-14 sm:pb-20 lg:pb-24"
      >
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs sm:text-sm font-medium tracking-wide text-[#F3ECE1] mb-4">
            <span className="whitespace-nowrap">Corlim, Goa</span>
            <span className="whitespace-nowrap">
              <span aria-hidden="true" className="mr-2.5">·</span>
              Furniture Manufacturer
            </span>
            <span className="whitespace-nowrap tabular-nums">
              <span aria-hidden="true" className="mr-2.5">·</span>
              4.3 Google Rating
            </span>
          </div>

          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium tracking-tight leading-[1.08] text-white [text-wrap:balance]">
            Handcrafted Solid Wood Furniture Built for Generations
          </h1>

          <p className="mt-5 text-base sm:text-lg text-[#EAE4DC] max-w-2xl leading-relaxed">
            From custom Burma teak living ensembles and full-height wardrobes to precision kitchen cabinetry, Taj Furniture manufactures bespoke timber interiors directly at our Corlim workshop.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#catalogue"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#FAF9F6] text-[#1C1917] text-sm font-semibold hover:bg-[#EDE7DD] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <span>Explore Our Collection</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-lg bg-[#1B4332] text-white text-sm font-semibold border border-[#2D6A4F] hover:bg-[#143326] transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Contact Us on WhatsApp</span>
            </a>
          </div>
        </div>

        {/* Clean architectural horizontal baseline */}
        <div className="mt-12 pt-6 border-t border-white/20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-8 text-xs sm:text-sm text-[#E7DED1]">
          <div>
            <span className="block text-white font-medium">Showroom & Workshop</span>
            <span className="text-[#D6CEC2]">Ravalnath Nagar, Mangaddo, Corlim</span>
          </div>
          <div>
            <span className="block text-white font-medium">Direct Telephone</span>
            <span className="tabular-nums text-[#D6CEC2]">{BUSINESS_INFO.phoneDisplay}</span>
          </div>
          <div>
            <span className="block text-white font-medium">Workshop Hours</span>
            <span className="tabular-nums text-[#D6CEC2]">{BUSINESS_INFO.hoursDisplay}</span>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
