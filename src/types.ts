export interface Product {
  id: string;
  nameAr: string;
  nameEn: string;
  descriptionAr: string;
  descriptionEn: string;
  price: number;
  category: 'bags' | 'clothing' | 'baby' | 'flowers' | 'toys';
  image: string;
  code: string;
  isNew: boolean;
  createdAt: string;
}

export interface AppSettings {
  whatsappNumber: string;
  adminPassword?: string;
}

export type Category = 'all' | 'bags' | 'clothing' | 'baby' | 'flowers' | 'toys';
