import { Category, Product, ProductVariant } from '../types';

export const mockCategories: Category[] = [
  {
    id: 'cat-01',
    name: 'Sun Films',
    slug: 'sun-films',
    description: 'Premium heat rejection and privacy films for your automotive glass.',
    products: [] // Assigned later
  },
  {
    id: 'cat-02',
    name: 'Paint Protection Films',
    slug: 'ppf',
    description: 'Self-healing, invisible shields designed to protect your car paint from scratches.',
    products: []
  },
  {
    id: 'cat-03',
    name: 'Paint Protection Coatings',
    slug: 'coatings',
    description: 'Ceramic coatings for extreme gloss, hydrophobicity, and chemical resistance.',
    products: []
  }
];

export const mockProducts: Product[] = [
  {
    id: 'prod-sf-01',
    name: 'PMD Nano-Ceramic Window Film',
    slug: 'pmd-nano-ceramic-film',
    categoryId: 'cat-01',
    description: 'Industry-leading heat rejection technology that keeps your cabin cool and protects against UV radiation.',
    basePrice: 15000,
    mrpPrice: 20000,
    isVerified: true,
    educationTitle: 'Why Nano-Ceramic?',
    educationContent: 'Traditional dyed films fade and only block light. Nano-ceramic blocks up to 99% of IR heat, keeping your AC efficient and your interior pristine without affecting cellular signals.',
    sourceTransparency: 'Manufactured in USA - ISO 9001 Certified Facility.',
    imageUrl: 'https://images.unsplash.com/photo-1555543419-f55aeaf6f455?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ratings: 4.8,
    reviewsCount: 124,
    variants: [
      { id: 'var-sf-01-a', productId: 'prod-sf-01', name: 'Sedan (All Glasses)', price: 15000, stockCount: 10 },
      { id: 'var-sf-01-b', productId: 'prod-sf-01', name: 'SUV (All Glasses)', price: 18000, stockCount: 5 }
    ]
  },
  {
    id: 'prod-ppf-01',
    name: 'PMD Stealth TPU Guard',
    slug: 'pmd-stealth-tpu-guard',
    categoryId: 'cat-02',
    description: 'Ultra-thick 8-mil TPU film with rapid self-healing properties.',
    basePrice: 85000,
    mrpPrice: 95000,
    isVerified: true,
    educationTitle: 'TPU vs TPH',
    educationContent: 'TPH turns yellow and cracks over time. Our Stealth TPU is engineered for 10-year durability, maintaining optical clarity and actively self-healing swirl marks under sunlight.',
    sourceTransparency: 'Imported from South Korea - Premium Grade TPU.',
    imageUrl: 'https://images.unsplash.com/photo-1620063236081-30e0600eb9db?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ratings: 4.9,
    reviewsCount: 89,
    variants: [
      { id: 'var-ppf-01-a', productId: 'prod-ppf-01', name: 'Front Bumper Only', price: 25000, stockCount: 12 },
      { id: 'var-ppf-01-b', productId: 'prod-ppf-01', name: 'Full Car Paint Guard', price: 85000, stockCount: 3 }
    ]
  },
  {
    id: 'prod-coat-01',
    name: 'PMD 9H Graphene Ceramic Coating',
    slug: 'pmd-9h-graphene-ceramic',
    categoryId: 'cat-03',
    description: 'Next-generation graphene-infused coating offering extreme water beading and mirror finish.',
    basePrice: 22000,
    mrpPrice: 30000,
    isVerified: true,
    educationTitle: 'What makes Graphene better?',
    educationContent: 'Unlike standard SiO2 ceramic coatings, graphene reduces heat absorption on dark paints, preventing water spot etching while providing a slicker surface.',
    sourceTransparency: 'Formulated in Germany.',
    imageUrl: 'https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    ratings: 4.7,
    reviewsCount: 201,
    variants: [
      { id: 'var-coat-01-a', productId: 'prod-coat-01', name: 'Standard (1 Layer)', price: 22000, stockCount: 20 },
      { id: 'var-coat-01-b', productId: 'prod-coat-01', name: 'Pro (3 Layers)', price: 35000, stockCount: 8 }
    ]
  }
];

// Link products to categories
mockCategories[0].products.push(mockProducts[0]);
mockCategories[1].products.push(mockProducts[1]);
mockCategories[2].products.push(mockProducts[2]);

export const getProductsByCategorySlug = (slug: string) => {
  return mockProducts.filter(p => mockCategories.find(c => c.id === p.categoryId)?.slug === slug);
};

export const getProductBySlug = (slug: string) => {
  return mockProducts.find(p => p.slug === slug);
};
