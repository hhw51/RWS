export const CRAFT_MATERIALS = [
  'Blue Pottery',
  'Brass Metal',
  'Camel Bone',
  'Glasswork',
  'Marble & Onyx',
  'Naqshi Art',
  'Salt Lamps',
  'Sheesham Wood',
  'Sword Frames & Arms',
  'Truck Art',
  'Fridge Magnets',
  'Swati Art',
  'Others',
] as const;

export type CraftMaterial = (typeof CRAFT_MATERIALS)[number];

export const FUNCTIONAL_CATEGORIES = [
  'Swords',
  'Souvenirs',
  'Tissue Boxes',
  'Jewelry Boxes',
  'Keyrings',
  'Plates',
  'Imported China',
  'Trays',
  'Tabla Sets',
  'Ship Models',
  'Dolls',
  'Chess Sets',
  'Fridge Magnets',
  'Clocks / Wall Clocks',
  'Lamps',
  'Wall Hangings',
  'Ash Trays',
  'Charpai Bottles',
  'Fruit Baskets',
  'Candy Boxes',
  'Pen Holders',
  'Sugar Pots',
  'Brass Glasses',
  'Animal Figurines',
  'Vases',
  'Tea Cups',
  'Coffee Tables',
] as const;

export type FunctionalCategory = (typeof FUNCTIONAL_CATEGORIES)[number];

export const BRAND_CONFIG = {
  name: 'RWS Craftivity',
  shortName: 'RWS Craftivity',
  domain: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.rwscraftivity.com',
  address: 'Lahore, Punjab, Pakistan',
  phone: process.env.NEXT_PUBLIC_SUPPORT_PHONE || '+92 321 9981625',
  phoneE164: process.env.NEXT_PUBLIC_SUPPORT_PHONE_E164 || '+923219981625',
  whatsappNumber: process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '923219981625',
  email: 'concierge@rwscraftivity.com',
  ordersEmail: 'orders@rwscraftivity.com',
};

export function buildWhatsappUrl(message?: string, phoneNumber?: string): string {
  const target = phoneNumber || BRAND_CONFIG.whatsappNumber;
  if (!message) {
    return `https://wa.me/${target}`;
  }
  return `https://wa.me/${target}?text=${encodeURIComponent(message)}`;
}

export const FLAGSHIP_STORE_INFO = {
  name: BRAND_CONFIG.name,
  address: BRAND_CONFIG.address,
  mapsUrl: process.env.NEXT_PUBLIC_MAPS_URL || '',
  phone: BRAND_CONFIG.phone,
  whatsappNumber: BRAND_CONFIG.whatsappNumber,
  email: BRAND_CONFIG.email,
};
