import { useState, useMemo } from 'react';
import { Search, MessageCircle, Eye, X } from 'lucide-react';
import {
  BUSINESS_INFO,
  CATALOGUE_PRODUCTS,
  type CatalogueCategory,
  type FurnitureProduct,
} from '../data/business';
import {
  CATALOGUE_CATEGORIES,
  buildProductEnquiryMessage,
  buildWhatsAppUrl,
  filterCatalogue,
  getCategoryCounts,
} from '../utils/furniture';
import { ResilientImage } from './ResilientImage';
import { ProductModal } from './ProductModal';

export function CatalogueSection() {
  const [activeCategory, setActiveCategory] = useState<CatalogueCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState<FurnitureProduct | null>(null);

  const categoryCounts = useMemo(() => getCategoryCounts(CATALOGUE_PRODUCTS), []);

  const filteredProducts = useMemo(
    () => filterCatalogue(CATALOGUE_PRODUCTS, activeCategory, searchQuery),
    [activeCategory, searchQuery]
  );

  return (
    <section id="catalogue" className="py-20 lg:py-28 bg-[#FAF9F6] text-[#1C1917] border-b border-[#E5E0D8]">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-xs font-medium text-[#78716C] mb-3">
              <span>Furniture Catalogue</span>
              <span aria-hidden="true">·</span>
              <span>Made to Measure</span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-medium tracking-tight text-[#1C1917] [text-wrap:balance]">
              Signature Pieces & Custom Commissions
            </h2>
            <p className="mt-3 text-base text-[#44403C] leading-relaxed">
              Every piece is built to your room measurements and timber finish preference. Tap any item to view craftsmanship specifications or request a quote on WhatsApp.
            </p>
          </div>

          {/* Search Input */}
          <div className="w-full lg:w-72 shrink-0">
            <label htmlFor="catalogue-search" className="sr-only">
              Search furniture catalogue
            </label>
            <div className="relative">
              <Search
                className="w-4 h-4 text-[#78716C] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                aria-hidden="true"
              />
              <input
                id="catalogue-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search teak, wardrobe, dining..."
                className="w-full pl-10 pr-9 py-2.5 text-sm bg-white border border-[#D6CEC2] rounded-lg text-[#1C1917] placeholder:text-[#78716C] focus:outline-none focus:border-[#8B5E34]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search query"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#78716C] hover:text-[#1C1917]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div
          role="tablist"
          aria-label="Furniture categories"
          className="flex flex-wrap items-center gap-2 pb-8 mb-8 border-b border-[#E5E0D8]"
        >
          {CATALOGUE_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(category)}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34] ${
                  isActive
                    ? 'bg-[#1C1917] text-white'
                    : 'bg-[#F3F1ED] text-[#44403C] hover:bg-[#E7E2D8] hover:text-[#1C1917]'
                }`}
              >
                <span>{category}</span>
                <span className="ml-1.5 opacity-70 tabular-nums">({categoryCounts[category]})</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid or Empty State */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 px-6 text-center rounded-xl border border-[#E5E0D8] bg-[#F3F1ED]">
            <p className="font-display text-xl text-[#1C1917]">
              No matching furniture pieces found
            </p>
            <p className="mt-2 text-sm text-[#57534E]">
              Try clearing your search filter or send us your custom design photo directly on WhatsApp.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setSearchQuery('');
                }}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1C1917] text-white hover:bg-[#3A322C] transition-colors"
              >
                Show All Furniture
              </button>
              <a
                href={buildWhatsAppUrl(
                  BUSINESS_INFO.phoneDigits,
                  'Hello Taj Furniture, I am looking for a custom solid wood piece and would like to share dimensions.'
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#1B4332] text-white hover:bg-[#143326] transition-colors"
              >
                Ask on WhatsApp
              </a>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredProducts.map((product) => {
              const whatsappHref = buildWhatsAppUrl(
                BUSINESS_INFO.phoneDigits,
                buildProductEnquiryMessage(product.name, product.category, product.material)
              );

              return (
                <article
                  key={product.id}
                  data-testid="catalogue-card"
                  className="group flex flex-col justify-between bg-white rounded-xl border border-[#E5E0D8] overflow-hidden transition-transform duration-200 hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      aria-label={`View specifications for ${product.name}`}
                      className="block w-full aspect-[4/3] overflow-hidden bg-[#EAE5DC] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
                    >
                      <ResilientImage
                        src={product.image}
                        alt={product.imageAlt}
                        className={`w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${product.imageClassName ?? ''}`}
                      />
                    </button>

                    <div className="p-6">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#78716C] mb-2">
                        <span>{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.material}</span>
                      </div>

                      <h3 className="font-display text-xl font-medium text-[#1C1917] leading-snug">
                        {product.name}
                      </h3>

                      <p className="mt-2.5 text-sm text-[#44403C] leading-relaxed">
                        {product.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="px-6 pb-6 pt-2 flex items-center gap-2.5">
                    <a
                      href={whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#1B4332] text-white text-xs font-semibold hover:bg-[#143326] transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Enquire on WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProduct(product)}
                      aria-label={`Details for ${product.name}`}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-[#D6CEC2] text-xs font-semibold text-[#1C1917] hover:bg-[#F3F1ED] transition-colors whitespace-nowrap shrink-0"
                    >
                      <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Details</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>

      <ProductModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </section>
  );
}
