/**
 * Digitec Application Types
 */

export type AppTab = 'printers' | 'replacement-parts' | 'technical-support' | 'specs' | 'about-us' | 'contact-us' | 'faqs';

export interface CatalogItem {
  id: string;
  sku: string;
  name: string;
  category: string;
  description: string;
  price: number;
  image: string;
  status: 'In Stock' | 'OEM Part' | 'Pro Tier' | 'Limited' | 'Verified' | 'New Release';
  availability: string;
  material?: string;
  weight?: string;
  tolerances?: string;
  maxTemp?: string;
  driveRatio?: string;
  processor?: string;
  voltage?: string;
  accuracy?: string;
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  bullets?: string[];
  actions?: {
    label: string;
    action: string;
  }[];
}

export interface CartItem {
  item: CatalogItem;
  quantity: number;
}
