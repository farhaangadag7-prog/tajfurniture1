export type CatalogueCategory =
  | 'All'
  | 'Living & Seating'
  | 'Bedroom & Wardrobes'
  | 'Dining & Tables'
  | 'Kitchen & Storage';

export interface FurnitureProduct {
  id: string;
  name: string;
  category: Exclude<CatalogueCategory, 'All'>;
  material: string;
  dimensions: string;
  shortDescription: string;
  craftDetails: string;
  image: string;
  imageAlt: string;
  imageClassName?: string;
}

export interface BusinessService {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  image: string;
  imageAlt: string;
  enquiryTopic: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: string;
  location: string;
  caption: string;
  image: string;
  imageAlt: string;
}

export const BUSINESS_INFO = {
  name: 'Taj Furniture',
  legalName: 'TAJ FURNITURE',
  category: 'Furniture Manufacturer',
  tagline: 'Handcrafted Solid Wood Furniture & Custom Interiors',
  phoneDisplay: '+91 97644 23332',
  phoneDigits: '919764423332',
  addressLine1: 'Ravalnath Nagar, Mangaddo',
  addressLine2: 'Corlim, Goa 403110, India',
  fullAddress: 'Ravalnath Nagar, Mangaddo, Corlim, Goa 403110, India',
  plusCode: 'GW2P+4R Corlim, Goa, India',
  hoursDisplay: '9:00 AM – 6:00 PM',
  hoursNote: 'Monday – Saturday (Holiday hours may vary)',
  googleMapsUrl: 'https://maps.app.goo.gl/UfLCo2AFVN8LnXMF7',
  googleMapsEmbedQuery: 'TAJ FURNITURE, Ravalnath Nagar, Mangaddo, Corlim, Goa 403110',
  coordinates: {
    lat: 15.5003058,
    lng: 73.9370099,
  },
  googleRating: 4.3,
} as const;

export const HERO_IMAGE = {
  src: '/src/assets/images/hero_taj_showroom_1796287391740.jpg',
  alt: 'Architectural sunlit living and dining space furnished with handcrafted solid teakwood sofa, fluted sideboard, and dining table',
};

export const WORKSHOP_IMAGE = {
  src: '/src/assets/images/about_workshop_craft_1796287394137.jpg',
  alt: 'Master furniture maker hand-planing a solid teakwood mortise-and-tenon joint inside the Taj Furniture workshop',
};

export const VERIFIED_SERVICES: BusinessService[] = [
  {
    id: 'furniture-manufacturing',
    index: '01',
    title: 'Solid Wood Furniture Manufacturing',
    subtitle: 'Made to Order in Corlim, Goa',
    description:
      'Complete residential and hospitality furniture fabricated directly at our Corlim workshop using seasoned Burma teak, Indian rosewood, and kiln-dried hardwood.',
    highlights: [
      'Traditional mortise-and-tenon joinery',
      'Custom room sizing and finish matching',
      'Direct workshop craftsmanship without middlemen',
    ],
    image: '/src/assets/images/cat_living_teak_sofa_1796287392025.jpg',
    imageAlt: 'Handcrafted solid Burma teakwood sofa and matching coffee table against natural stone',
    enquiryTopic: 'Solid Wood Furniture Manufacturing',
  },
  {
    id: 'custom-woodwork-wardrobes',
    index: '02',
    title: 'Custom Wardrobes & Bedroom Suites',
    subtitle: 'Architectural Fit & Joinery',
    description:
      'Floor-to-ceiling wardrobes, integrated dressing vanities, and solid timber beds tailored to your exact wall niches and coastal Goan climate conditions.',
    highlights: [
      'Full-height loft and hinged wardrobe bays',
      'Integrated mirror and study vanity units',
      'Moisture-resistant coastal wood sealing',
    ],
    image: '/src/assets/images/cat_bedroom_wardrobe_1796287393092.jpg',
    imageAlt: 'Custom full-height solid wood wardrobe with integrated dressing mirror and bed frame',
    enquiryTopic: 'Custom Wardrobes & Bedroom Suites',
  },
  {
    id: 'kitchen-cabinet-services',
    index: '03',
    title: 'Kitchen Cabinetry & Restoration',
    subtitle: 'Bespoke Fabrication & Repair',
    description:
      'Custom timber kitchen cabinets, pantry shelving, and thorough cabinet repair and hardware restoration designed for daily durability and clean lines.',
    highlights: [
      'Custom hardwood shutters and pantry towers',
      'Cabinet door alignment, hinge & channel repair',
      'Matte natural polish and protective sealing',
    ],
    image: '/src/assets/images/cat_kitchen_cabinetry_1796287393920.jpg',
    imageAlt: 'Custom fluted solid teakwood kitchen cabinetry with brass pulls and stone counter',
    enquiryTopic: 'Kitchen Cabinetry & Repair Services',
  },
];

export const CATALOGUE_PRODUCTS: FurnitureProduct[] = [
  {
    id: 'mangaddo-teak-sofa',
    name: 'Corlim Architectural 3-Seater Sofa',
    category: 'Living & Seating',
    material: 'Seasoned Burma Teak · Natural Linen',
    dimensions: 'Custom 3-Seater / L-Shape Configurations',
    shortDescription:
      'Deep-seated solid teakwood frame with exposed arm joinery and breathable high-resilience cushions crafted for airy coastal living rooms.',
    craftDetails:
      'Built from kiln-dried solid teak rails with hand-rubbed satin oil finish and removable linen upholstery.',
    image: '/src/assets/images/cat_living_teak_sofa_1796287392025.jpg',
    imageAlt: 'Solid teakwood three-seater sofa with oatmeal cushions and matching timber coffee table',
  },
  {
    id: 'mandovi-curved-lounge',
    name: 'Mandovi Sculpted Lounge Set',
    category: 'Living & Seating',
    material: 'Solid Teakwood · Bouclé & Linen',
    dimensions: 'Tailored Seating & Low Plinth Table',
    shortDescription:
      'Sweeping curved solid wood base paired with matching lounge armchair and turned coffee table for open-plan residences.',
    craftDetails:
      'Steam-bent and CNC-refined solid timber apron supported by chamfered solid legs.',
    image: '/src/assets/images/hero_taj_showroom_1796287391740.jpg',
    imageAlt: 'Curved solid wood lounge sofa paired with timber coffee table and armchair',
    imageClassName: 'object-[25%_75%] scale-[1.18]',
  },
  {
    id: 'goa-heritage-wardrobe',
    name: 'Heritage Full-Height Wardrobe & Vanity',
    category: 'Bedroom & Wardrobes',
    material: 'Solid Rosewood & Teak · Brass Hardware',
    dimensions: 'Custom Wall-to-Wall & Loft Sizing',
    shortDescription:
      'Multi-bay wooden wardrobe featuring overhead loft compartments, breathable cane-accent panels, and a built-in dressing desk.',
    craftDetails:
      'Constructed with heavy-duty solid timber stiles, soft-close brass hinges, and deep dovetailed drawers.',
    image: '/src/assets/images/cat_bedroom_wardrobe_1796287393092.jpg',
    imageAlt: 'Custom full-height rosewood and teak wardrobe with integrated dressing table',
    imageClassName: 'object-[28%_38%]',
  },
  {
    id: 'ravalnath-platform-bed',
    name: 'Ravalnath Low-Profile Timber Bed',
    category: 'Bedroom & Wardrobes',
    material: 'Solid Teakwood · Woven Headboard',
    dimensions: 'Queen, King & Custom Mattress Sizes',
    shortDescription:
      'Sturdy solid wood bedstead with hand-finished lattice headboard detailing and optional under-bed hydraulic or drawer storage.',
    craftDetails:
      'Engineered with thick perimeter rails and slatted hardwood mattress support for lasting stability.',
    image: '/src/assets/images/cat_bedroom_wardrobe_1796287393092.jpg',
    imageAlt: 'Handcrafted solid wood platform bed in a sunlit contemporary Goan bedroom',
    imageClassName: 'object-[92%_86%] scale-[1.42]',
  },
  {
    id: 'atelier-six-seater-dining',
    name: 'Atelier 6-Seater Solid Dining Ensemble',
    category: 'Dining & Tables',
    material: 'Solid Teak Slab · Cane Back Chairs',
    dimensions: '4, 6 & 8-Seater Custom Lengths',
    shortDescription:
      'Generous chamfered-edge dining table anchored by twin architectural pedestal legs and six breathable woven-cane timber chairs.',
    craftDetails:
      'Sealed with food-safe matte polyurethane to resist heat, spills, and coastal humidity.',
    image: '/src/assets/images/cat_dining_table_set_1796287393392.jpg',
    imageAlt: 'Six-seater solid teakwood dining table and woven-back dining chairs',
  },
  {
    id: 'fluted-teak-credenza',
    name: 'Fluted Teak Sideboard & Console',
    category: 'Dining & Tables',
    material: 'Fluted Solid Teak · Stone Top',
    dimensions: 'Custom Widths from 150 cm to 240 cm',
    shortDescription:
      'Sculpted tambour-inspired fluted doors concealing adjustable crockery and tableware storage behind a warm stone top.',
    craftDetails:
      'Individually milled vertical teak battens aligned seamlessly across curved end panels.',
    image: '/src/assets/images/hero_taj_showroom_1796287391740.jpg',
    imageAlt: 'Fluted solid teak credenza sideboard under warm architectural lighting',
    imageClassName: 'object-[48%_56%] scale-[1.55]',
  },
  {
    id: 'coastal-fluted-kitchen',
    name: 'Coastal Teak Modular Kitchen Cabinetry',
    category: 'Kitchen & Storage',
    material: 'Seasoned Teak · Brushed Brass Pulls',
    dimensions: 'Site-Measured L, U & Island Layouts',
    shortDescription:
      'Architectural vertical-slat kitchen cabinetry with full-height pantry storage, island drawers, and dedicated cabinet servicing.',
    craftDetails:
      'Treated core carcasses paired with solid teak fronts and heavy-duty stainless hardware.',
    image: '/src/assets/images/cat_kitchen_cabinetry_1796287393920.jpg',
    imageAlt: 'Custom fluted teakwood kitchen cabinets with island seating and brass pulls',
  },
  {
    id: 'bespoke-joinery-restoration',
    name: 'Custom Timber Shelving & Cabinet Repair',
    category: 'Kitchen & Storage',
    material: 'Matched Hardwoods · Hardware Upgrade',
    dimensions: 'In-Home Assessment & Workshop Finishing',
    shortDescription:
      'Precision repair, re-polishing, shutter replacement, and custom add-on storage units crafted to match existing home woodwork.',
    craftDetails:
      'Includes door realignment, soft-close hinge retrofitting, and French or matte melamine refinishing.',
    image: '/src/assets/images/about_workshop_craft_1796287394137.jpg',
    imageAlt: 'Master craftsman hand-planing solid wood cabinetry joinery in workshop',
  },
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-living-showcase',
    title: 'Open-Plan Timber Residence',
    category: 'Living & Dining Suite',
    location: 'North Goa Commission',
    caption: 'Curved solid wood sofa, fluted credenza, and sculpted dining table crafted as a unified residence package.',
    image: '/src/assets/images/hero_taj_showroom_1796287391740.jpg',
    imageAlt: 'Full open-plan residence featuring custom teak living and dining furniture',
  },
  {
    id: 'gal-wardrobe-suite',
    title: 'Twin-Bay Wardrobe & Dressing Niche',
    category: 'Bedroom Joinery',
    location: 'Corlim & Old Goa',
    caption: 'Floor-to-ceiling solid wood wardrobe with integrated vanity desk, brass hardware, and matching timber bed.',
    image: '/src/assets/images/cat_bedroom_wardrobe_1796287393092.jpg',
    imageAlt: 'Custom built-in rosewood and teak wardrobe with central vanity desk',
  },
  {
    id: 'gal-dining-room',
    title: 'Pedestal Teak Dining Table',
    category: 'Dining Craftsmanship',
    location: 'Goa Villa Project',
    caption: 'Chamfered solid teak tabletop paired with woven-cane dining chairs bathed in golden afternoon light.',
    image: '/src/assets/images/cat_dining_table_set_1796287393392.jpg',
    imageAlt: 'Solid teak dining table and six woven timber chairs',
  },
  {
    id: 'gal-kitchen-island',
    title: 'Fluted Timber Villa Kitchen',
    category: 'Kitchen Cabinetry',
    location: 'Coastal Goa Residence',
    caption: 'Bespoke vertical-slat teak cabinets and island storage built for coastal longevity and warm minimalism.',
    image: '/src/assets/images/cat_kitchen_cabinetry_1796287393920.jpg',
    imageAlt: 'Fluted solid teakwood kitchen cabinetry and bar stools',
  },
  {
    id: 'gal-sofa-detail',
    title: 'Mortise-and-Tenon Lounge Sofa',
    category: 'Living Room Seating',
    location: 'Showroom Collection',
    caption: 'Clean-lined solid Burma teak sofa frame and matching timber coffee table finished in natural matte oil.',
    image: '/src/assets/images/cat_living_teak_sofa_1796287392025.jpg',
    imageAlt: 'Burma teak sofa and solid wood coffee table in sunlit interior',
  },
  {
    id: 'gal-workshop-joinery',
    title: 'Hand-Planed Joinery Bench',
    category: 'Corlim Workshop',
    location: 'Ravalnath Nagar, Corlim',
    caption: 'Every tenon joint is hand-fitted and planed at our Mangaddo, Corlim workshop before final polishing.',
    image: '/src/assets/images/about_workshop_craft_1796287394137.jpg',
    imageAlt: 'Craftsman fitting a solid wood joint with hand plane in the Taj Furniture workshop',
  },
];
