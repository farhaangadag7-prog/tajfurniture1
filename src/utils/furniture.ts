import type { CatalogueCategory, FurnitureProduct } from '../data/business';

export const CATALOGUE_CATEGORIES: CatalogueCategory[] = [
  'All',
  'Living & Seating',
  'Bedroom & Wardrobes',
  'Dining & Tables',
  'Kitchen & Storage',
];

export function buildWhatsAppUrl(phoneDigits: string, message: string): string {
  const sanitizedDigits = phoneDigits.replace(/\D/g, '');
  const encodedMessage = encodeURIComponent(message.trim());
  if (!encodedMessage) {
    return `https://wa.me/${sanitizedDigits}`;
  }
  return `https://wa.me/${sanitizedDigits}?text=${encodedMessage}`;
}

export function buildProductEnquiryMessage(
  productName: string,
  category: string,
  material?: string
): string {
  const materialSuffix = material ? ` (${material})` : '';
  return `Hello Taj Furniture, I would like to enquire about "${productName}" under ${category}${materialSuffix}. Could you share custom sizing options and availability?`;
}

export function buildServiceEnquiryMessage(serviceTitle: string): string {
  return `Hello Taj Furniture, I would like to discuss a requirement for "${serviceTitle}" at my property in Goa. Please let me know how we can schedule a measurement or consultation.`;
}

export function formatTelHref(phone: string): string {
  const cleaned = phone.replace(/[^\d+]/g, '');
  return `tel:${cleaned}`;
}

export function filterCatalogue(
  items: FurnitureProduct[],
  category: CatalogueCategory,
  searchQuery: string
): FurnitureProduct[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return items.filter((item) => {
    const matchesCategory = category === 'All' || item.category === category;
    if (!matchesCategory) {
      return false;
    }

    if (!normalizedQuery) {
      return true;
    }

    return (
      item.name.toLowerCase().includes(normalizedQuery) ||
      item.category.toLowerCase().includes(normalizedQuery) ||
      item.material.toLowerCase().includes(normalizedQuery) ||
      item.shortDescription.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function getCategoryCounts(
  items: FurnitureProduct[]
): Record<CatalogueCategory, number> {
  const counts: Record<CatalogueCategory, number> = {
    All: items.length,
    'Living & Seating': 0,
    'Bedroom & Wardrobes': 0,
    'Dining & Tables': 0,
    'Kitchen & Storage': 0,
  };

  for (const item of items) {
    counts[item.category] += 1;
  }

  return counts;
}
