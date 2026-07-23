import { Product, CartItem, GA4Item, GA4EcommercePayload, TrackedEvent, GA4EventType, Promotion } from '../types';

// Ensure window.dataLayer exists
if (typeof window !== 'undefined') {
  (window as any).dataLayer = (window as any).dataLayer || [];
}

const EVENT_LISTENERS: Set<(event: TrackedEvent) => void> = new Set();

export function subscribeToEvents(callback: (event: TrackedEvent) => void) {
  EVENT_LISTENERS.add(callback);
  return () => {
    EVENT_LISTENERS.delete(callback);
  };
}

function notifyListeners(event: TrackedEvent) {
  EVENT_LISTENERS.forEach(cb => cb(event));
}

export function formatProductToGA4Item(product: Product, index?: number, quantity: number = 1, variant?: string): GA4Item {
  return {
    item_id: product.id,
    item_name: product.name,
    price: product.price,
    quantity: quantity,
    item_brand: product.brand,
    item_category: product.category,
    item_category2: product.subCategory,
    item_variant: variant,
    currency: product.currency || 'USD',
    ...(index !== undefined ? { index } : {})
  };
}

export function formatCartItemsToGA4Items(cartItems: CartItem[]): GA4Item[] {
  return cartItems.map((item, idx) => {
    const variantStr = Object.entries(item.selectedVariants || {})
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
    return formatProductToGA4Item(item.product, idx + 1, item.quantity, variantStr || undefined);
  });
}

function validateGA4Payload(eventName: GA4EventType, payload: GA4EcommercePayload | any) {
  const checks: { field: string; description: string; present: boolean }[] = [];

  if (eventName === 'page_view') {
    checks.push({ field: 'page_location', description: 'URL or location path of the page', present: Boolean(payload.page_location) });
    checks.push({ field: 'page_title', description: 'Title of the current page view', present: Boolean(payload.page_title) });
    return { checks, isValid: checks.every(c => c.present) };
  }

  if (eventName === 'search') {
    checks.push({ field: 'search_term', description: 'The query string entered by the user', present: Boolean(payload.search_term) });
    return { checks, isValid: checks.every(c => c.present) };
  }

  if (['view_promotion', 'select_promotion'].includes(eventName)) {
    checks.push({ field: 'promotion_id', description: 'Unique identifier for the promotion/banner', present: Boolean(payload.promotion_id) });
    checks.push({ field: 'promotion_name', description: 'Name or title of the promotion banner', present: Boolean(payload.promotion_name) });
    return { checks, isValid: checks.every(c => c.present) };
  }

  if (['login', 'sign_up'].includes(eventName)) {
    checks.push({ field: 'method', description: 'Authentication method used (e.g., Email, Google)', present: Boolean(payload.method) });
    return { checks, isValid: checks.every(c => c.present) };
  }

  if (['subscribe_newsletter', 'contact_form_submit', 'generate_lead'].includes(eventName)) {
    checks.push({ field: 'value', description: 'Lead estimation value or form identifier', present: typeof payload.value === 'number' || Boolean(payload.form_id || payload.email) });
    return { checks, isValid: checks.every(c => c.present) };
  }

  // Standard Ecommerce checks
  checks.push({
    field: 'currency',
    description: '3-letter ISO 4217 currency code (e.g., USD)',
    present: Boolean(payload.currency)
  });

  checks.push({
    field: 'items',
    description: 'Array of item objects containing item_id and item_name',
    present: Array.isArray(payload.items) && payload.items.length > 0
  });

  if (['view_item', 'add_to_cart', 'remove_from_cart', 'begin_checkout', 'purchase', 'add_shipping_info', 'add_payment_info'].includes(eventName)) {
    checks.push({
      field: 'value',
      description: 'Monetary value of the event action',
      present: typeof payload.value === 'number' && !isNaN(payload.value)
    });
  }

  if (eventName === 'purchase') {
    checks.push({
      field: 'transaction_id',
      description: 'Unique transaction ID for conversion attribution',
      present: Boolean(payload.transaction_id)
    });
  }

  if (eventName === 'add_shipping_info') {
    checks.push({
      field: 'shipping_tier',
      description: 'Selected shipping method (e.g., Standard, Express)',
      present: Boolean(payload.shipping_tier)
    });
  }

  if (eventName === 'add_payment_info') {
    checks.push({
      field: 'payment_type',
      description: 'Selected payment method (e.g., Credit Card, PayPal)',
      present: Boolean(payload.payment_type)
    });
  }

  const isValid = checks.every(c => c.present);
  return { checks, isValid };
}

const EVENT_EXPLANATIONS: Record<GA4EventType, string> = {
  page_view: 'Triggered when a user navigates to a new page or view route in the eCommerce app.',
  view_item_list: 'Triggered when a user views a list of products/catalog. Measures item impression frequency.',
  select_item: 'Triggered when a user clicks on a product card from a list. Measures product click-through rate (CTR).',
  view_item: 'Triggered when a user views a product detail page. Key micro-conversion indicating interest.',
  add_to_cart: 'Triggered when a user adds items to cart. Essential step in purchase funnel measurement.',
  remove_from_cart: 'Triggered when an item is removed from the cart. Monitors cart friction and abandonment.',
  view_cart: 'Triggered when the shopping cart drawer or page is viewed.',
  begin_checkout: 'Triggered when the user initiates checkout process.',
  add_shipping_info: 'Triggered when shipping address and delivery option (shipping_tier) are selected.',
  add_payment_info: 'Triggered when payment method (payment_type) is selected during checkout.',
  purchase: 'Triggered when an order is completed. Primary macro-conversion event with full revenue reporting.',
  search: 'Triggered when a user searches products with a search term.',
  view_promotion: 'Triggered when a promotion banner enters the viewport.',
  select_promotion: 'Triggered when a user clicks an internal banner or promo link.',
  login: 'Triggered when a user logs into their store account.',
  sign_up: 'Triggered when a new user registers an account.',
  generate_lead: 'Triggered when a high-intent lead action occurs (e.g., newsletter or contact inquiry).',
  subscribe_newsletter: 'Triggered when a user subscribes to marketing emails.',
  contact_form_submit: 'Triggered when a user submits the contact form.'
};

export function logTrackingEvent(
  eventName: GA4EventType,
  payload: Record<string, any>
): TrackedEvent {
  const isEcommerce = [
    'view_item_list', 'select_item', 'view_item', 'add_to_cart', 'remove_from_cart',
    'view_cart', 'begin_checkout', 'add_shipping_info', 'add_payment_info', 'purchase',
    'view_promotion', 'select_promotion'
  ].includes(eventName);

  const dataLayerPush: Record<string, any> = {
    event: eventName,
    ...(isEcommerce ? { ecommerce: payload } : payload)
  };

  if (typeof window !== 'undefined') {
    (window as any).dataLayer = (window as any).dataLayer || [];
    if (isEcommerce) {
      // Clear previous ecommerce object to prevent parameter leakage
      (window as any).dataLayer.push({ ecommerce: null });
    }
    (window as any).dataLayer.push(dataLayerPush);

    // Also trigger gtag if available
    if (typeof (window as any).gtag === 'function') {
      (window as any).gtag('event', eventName, isEcommerce ? payload : payload);
    }

    // Also trigger Meta fbq if available
    if (typeof (window as any).fbq === 'function') {
      if (eventName === 'purchase') {
        (window as any).fbq('track', 'Purchase', { value: payload.value, currency: payload.currency });
      } else if (eventName === 'add_to_cart') {
        (window as any).fbq('track', 'AddToCart', { value: payload.value, currency: payload.currency });
      } else if (eventName === 'begin_checkout') {
        (window as any).fbq('track', 'InitiateCheckout', { value: payload.value, currency: payload.currency });
      } else if (eventName === 'view_item') {
        (window as any).fbq('track', 'ViewContent', { value: payload.value, currency: payload.currency });
      }
    }
  }

  const { checks, isValid } = validateGA4Payload(eventName, payload);

  const newTrackedEvent: TrackedEvent = {
    id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 }),
    eventName,
    dataLayerPayload: dataLayerPush as any,
    explanation: EVENT_EXPLANATIONS[eventName] || 'GA4 Data Layer Event.',
    requiredFields: checks,
    isValid
  };

  // Store in session history
  const existingHistory = getEventHistory();
  const updatedHistory = [newTrackedEvent, ...existingHistory];
  try {
    sessionStorage.setItem('ga4_tracking_history', JSON.stringify(updatedHistory));
  } catch (e) {
    console.error('SessionStorage error', e);
  }

  notifyListeners(newTrackedEvent);
  return newTrackedEvent;
}

export function logEcommerceEvent(
  eventName: GA4EventType,
  ecommercePayload: GA4EcommercePayload
): TrackedEvent {
  return logTrackingEvent(eventName, ecommercePayload);
}

export function getEventHistory(): TrackedEvent[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = sessionStorage.getItem('ga4_tracking_history');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function clearEventHistory() {
  if (typeof window !== 'undefined') {
    sessionStorage.removeItem('ga4_tracking_history');
    notifyListeners({
      id: 'clear',
      timestamp: new Date().toLocaleTimeString(),
      eventName: 'CLEAR_LOGS' as any,
      dataLayerPayload: {} as any,
      explanation: 'Logs cleared',
      requiredFields: [],
      isValid: true
    });
  }
}
