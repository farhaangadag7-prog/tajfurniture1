import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { BUSINESS_INFO, VERIFIED_SERVICES } from '../data/business';
import { buildServiceEnquiryMessage, buildWhatsAppUrl } from '../utils/furniture';
import { ResilientImage } from './ResilientImage';

export function ServicesSection() {
  return (
    <section id="services" className="py-20 lg:py-28 bg-[#F3F1ED] text-[#1C1917] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="max-w-2xl mb-12 lg:mb-16">
          <div className="flex items-center gap-2 text-xs font-medium text-[#78716C] mb-3">
            <span>Craft & Capabilities</span>
            <span aria-hidden="true">·</span>
            <span>Corlim Workshop</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
            Tailored Furniture Manufacturing & Woodwork Services
          </h2>
          <p className="mt-4 text-base text-[#44403C] leading-relaxed">
            Every commission is measured, milled, and finished by our woodworking team to fit your room architecture and daily use.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {VERIFIED_SERVICES.map((service, idx) => {
            const whatsappHref = buildWhatsAppUrl(
              BUSINESS_INFO.phoneDigits,
              buildServiceEnquiryMessage(service.enquiryTopic)
            );

            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col justify-between bg-[#FAF9F6] rounded-xl border border-[#E5E0D8] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <div>
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAE5DC]">
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>

                  <div className="p-6">
                    <div className="flex items-center gap-2 text-xs text-[#78716C] mb-2">
                      <span className="tabular-nums font-semibold text-[#8B5E34]">{service.index}</span>
                      <span aria-hidden="true">·</span>
                      <span>{service.subtitle}</span>
                    </div>

                    <h3 className="font-display text-xl font-medium text-[#1C1917]">
                      {service.title}
                    </h3>

                    <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="mt-5 pt-4 border-t border-[#E5E0D8] space-y-2 text-xs text-[#57534E]">
                      {service.highlights.map((item) => (
                        <li key={item} className="flex items-start gap-2">
                          <span className="text-[#8B5E34] font-semibold" aria-hidden="true">—</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-between w-full px-4 py-2.5 rounded-lg border border-[#D6CEC2] text-xs font-semibold text-[#1C1917] hover:bg-[#1C1917] hover:text-white hover:border-[#1C1917] transition-colors duration-150"
                  >
                    <span>Discuss This Service</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
