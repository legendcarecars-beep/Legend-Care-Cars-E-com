export interface ProductVariant {
  id: string;
  name: string;
  value: string;
}

export interface Review {
  id: string;
  author: string;
  rating: number;
  comment: string;
  date: string;
  verified: boolean;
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
  stockStatus: 'In Stock' | 'Low Stock' | 'Out of Stock';
  stockCount: number;
  variants: {
    type: string; // e.g. "Color" or "Switch Type"
    options: ProductVariant[];
  };
  images: string[]; // main image + thumbnails
  image: string; // fallback main image
  inStock: boolean;
  isFeatured?: boolean;
  isBestSeller?: boolean;
  isFlashSale?: boolean;
  reviews?: Review[];
}

export interface CartItem {
  product: Product;
  selectedVariants: Record<string, string>; // e.g. { Color: "Matte Black" }
  quantity: number;
}

export interface Promotion {
  promotion_id: string;
  promotion_name: string;
  creative_name: string;
  creative_slot: string;
  title: string;
  subtitle: string;
  badge?: string;
  image: string;
  ctaText: string;
  targetCategory?: string;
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
  discount?: number;
  coupon?: string;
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
  promotion_id?: string;
  promotion_name?: string;
  creative_name?: string;
  creative_slot?: string;
  location_id?: string;
  method?: string;
  items?: GA4Item[];
  [key: string]: any;
}

export interface TrackedEvent {
  id: string;
  timestamp: string;
  eventName: string;
  dataLayerPayload: {
    event: string;
    ecommerce?: GA4EcommercePayload;
    user_data?: Record<string, any>;
    form_data?: Record<string, any>;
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
  | 'page_view'
  | 'view_item_list'
  | 'select_item'
  | 'view_item'
  | 'add_to_cart'
  | 'remove_from_cart'
  | 'view_cart'
  | 'begin_checkout'
  | 'add_shipping_info'
  | 'add_payment_info'
  | 'purchase'
  | 'search'
  | 'view_promotion'
  | 'select_promotion'
  | 'login'
  | 'sign_up'
  | 'generate_lead'
  | 'subscribe_newsletter'
  | 'contact_form_submit';

export type PageView =
  | 'home'
  | 'shop'
  | 'product_detail'
  | 'cart'
  | 'checkout'
  | 'thank_you'
  | 'about'
  | 'contact';

export interface CustomerInfo {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  state: string;
  zipCode: string;
  country: string;
  shippingTier: string;
  paymentType: string;
}

export interface Order {
  orderId: string;
  date: string;
  items: CartItem[];
  customerInfo: CustomerInfo;
  subtotal: number;
  discount: number;
  shipping: number;
  tax: number;
  total: number;
  couponCode?: string;
}

