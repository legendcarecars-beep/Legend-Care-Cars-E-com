export interface ProductVariant {
  id: string;
  name: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  category: string;
  subCategory?: string;
  price: number;
  originalPrice?: number;
  currency: string;
  rating: number;
  reviewCount: number;
  description: string;
  features: string[];
  variants: {
    type: string; // e.g. "Color" or "Switch Type"
    options: ProductVariant[];
  };
  image: string;
  inStock: boolean;
}

export interface CartItem {
  product: Product;
  selectedVariants: Record<string, string>; // e.g. { Color: "Matte Black" }
  quantity: number;
}

export interface GA4Item {
  item_id: string;
  item_name: string;
  price: number;
  quantity?: number;
  item_brand?: string;
  item_category?: string;
  item_category2?: string;
  item_variant?: string;
  currency?: string;
  index?: number;
}

export interface GA4EcommercePayload {
  currency?: string;
  value?: number;
  coupon?: string;
  shipping?: number;
  tax?: number;
  transaction_id?: string;
  shipping_tier?: string;
  payment_type?: string;
  item_list_id?: string;
  item_list_name?: string;
  search_term?: string;
  items: GA4Item[];
}

export interface TrackedEvent {
  id: string;
  timestamp: string;
  eventName: string; // e.g. 'add_to_cart', 'purchase'
  dataLayerPayload: {
    event: string;
    ecommerce: GA4EcommercePayload;
    [key: string]: any;
  };
  explanation: string;
  requiredFields: {
    field: string;
    description: string;
    present: boolean;
  }[];
  isValid: boolean;
}

export type GA4EventType =
  | 'view_item_list'
  | 'select_item'
  | 'view_item'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'view_cart'
  | 'begin_checkout'
  | 'add_shipping_info'
  | 'add_payment_info'
  | 'purchase';
