import { MapPin, Phone, MessageCircle, Clock, ExternalLink } from 'lucide-react';
import { BUSINESS_INFO } from '../data/business';
import { buildWhatsAppUrl, formatTelHref } from '../utils/furniture';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Catalogue', href: '#catalogue' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
];

export function Footer() {
  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.phoneDigits,
    'Hello Taj Furniture, I would like to connect regarding furniture manufacturing or a showroom visit.'
  );

  return (
    <footer className="bg-[#141210] text-[#EAE4DC]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-2xl font-semibold tracking-tight text-white"
            >
              Taj Furniture
            </a>
            <p className="mt-3 text-sm text-[#B8B0A4] leading-relaxed max-w-sm">
              Handcrafted solid wood furniture, custom wardrobes, and kitchen cabinetry manufactured in Corlim, Goa.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors"
              >
                <MessageCircle className="w-4 h-4" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </a>
              <a
                href={BUSINESS_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-white/20 text-white text-xs font-semibold hover:bg-white/10 transition-colors"
              >
                <span>Google Maps</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-base font-medium text-white mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-[#B8B0A4]">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-white transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="lg:col-span-5 space-y-4">
            <h3 className="font-display text-base font-medium text-white mb-4">
              Showroom & Workshop Details
            </h3>

            <div className="flex items-start gap-3 text-sm text-[#B8B0A4]">
              <MapPin className="w-4 h-4 text-[#C69C6D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-white font-medium">{BUSINESS_INFO.legalName}</p>
                <p>{BUSINESS_INFO.fullAddress}</p>
                <a
                  href={BUSINESS_INFO.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-[#C69C6D] hover:underline mt-1"
                >
                  <span>Open in Google Maps ({BUSINESS_INFO.plusCode})</span>
                </a>
              </div>
            </div>

            <div className="flex items-center gap-3 text-sm text-[#B8B0A4]">
              <Phone className="w-4 h-4 text-[#C69C6D] shrink-0" aria-hidden="true" />
              <a
                href={formatTelHref(BUSINESS_INFO.phoneDisplay)}
                className="text-white hover:text-[#C69C6D] transition-colors tabular-nums"
              >
                {BUSINESS_INFO.phoneDisplay}
              </a>
            </div>

            <div className="flex items-start gap-3 text-sm text-[#B8B0A4]">
              <Clock className="w-4 h-4 text-[#C69C6D] shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <p className="text-white tabular-nums">{BUSINESS_INFO.hoursDisplay}</p>
                <p className="text-xs text-[#8C8378]">{BUSINESS_INFO.hoursNote}</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#8C8378]">
          <p>© {new Date().getFullYear()} Taj Furniture, Corlim, Goa. All rights reserved.</p>
          <p>Solid Wood Furniture Manufacturer · Custom Interiors</p>
        </div>
      </div>
    </footer>
  );
}
