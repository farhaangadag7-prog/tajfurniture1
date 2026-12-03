import { useEffect } from 'react';
import { X, MessageCircle, Phone } from 'lucide-react';
import { BUSINESS_INFO, type FurnitureProduct } from '../data/business';
import {
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  formatTelHref,
} from '../utils/furniture';
import { ResilientImage } from './ResilientImage';

interface ProductModalProps {
  product: FurnitureProduct | null;
  onClose: () => void;
}

export function ProductModal({ product, onClose }: ProductModalProps) {
  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) {
    return null;
  }

  const whatsappHref = buildWhatsAppUrl(
    BUSINESS_INFO.phoneDigits,
    buildProductEnquiryMessage(product.name, product.category, product.material)
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/65 backdrop-blur-xs"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FAF9F6] rounded-xl border border-[#E5E0D8] overflow-hidden shadow-2xl grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-lg bg-white/90 text-[#1C1917] border border-[#E5E0D8] flex items-center justify-center hover:bg-white transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="bg-[#EAE5DC] aspect-[4/3] md:aspect-auto">
          <ResilientImage
            src={product.image}
            alt={product.imageAlt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] mb-2">
              <span>{product.category}</span>
              <span aria-hidden="true">·</span>
              <span>Made to Order</span>
            </div>

            <h3
              id="product-modal-title"
              className="font-display text-2xl font-medium text-[#1C1917]"
            >
              {product.name}
            </h3>

            <p className="mt-3 text-sm text-[#44403C] leading-relaxed">
              {product.shortDescription}
            </p>

            <dl className="mt-6 pt-5 border-t border-[#E5E0D8] space-y-3 text-xs sm:text-sm">
              <div>
                <dt className="font-semibold text-[#1C1917]">Materials & Finish</dt>
                <dd className="text-[#57534E] mt-0.5">{product.material}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#1C1917]">Sizing & Configuration</dt>
                <dd className="text-[#57534E] mt-0.5">{product.dimensions}</dd>
              </div>
              <div>
                <dt className="font-semibold text-[#1C1917]">Joinery Note</dt>
                <dd className="text-[#57534E] mt-0.5">{product.craftDetails}</dd>
              </div>
            </dl>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row gap-2.5">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-[#1B4332] text-white text-xs sm:text-sm font-semibold hover:bg-[#143326] transition-colors"
            >
              <MessageCircle className="w-4 h-4" aria-hidden="true" />
              <span>Enquire on WhatsApp</span>
            </a>

            <a
              href={formatTelHref(BUSINESS_INFO.phoneDisplay)}
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg border border-[#D6CEC2] text-xs sm:text-sm font-semibold text-[#1C1917] hover:bg-[#F3F1ED] transition-colors whitespace-nowrap"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              <span>Call Workshop</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
