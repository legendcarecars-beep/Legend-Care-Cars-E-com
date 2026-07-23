import { Product, CartItem, GA4Item, GA4EcommercePayload, TrackedEvent, GA4EventType } from '../types';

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
    currency: product.currency,
    ...(index !== undefined ? { index } : {})
  };
}

export function formatCartItemsToGA4Items(cartItems: CartItem[]): GA4Item[] {
  return cartItems.map((item, idx) => {
    const variantStr = Object.entries(item.selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');
    return formatProductToGA4Item(item.product, idx + 1, item.quantity, variantStr || undefined);
  });
}

function validateGA4Payload(eventName: GA4EventType, payload: GA4EcommercePayload) {
  const checks: { field: string; description: string; present: boolean }[] = [];

  // Common checks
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
      description: 'Unique identifier for the transaction',
      present: Boolean(payload.transaction_id)
    });
  }

  if (eventName === 'add_shipping_info') {
    checks.push({
      field: 'shipping_tier',
      description: 'Selected shipping method (e.g. Standard, Express)',
      present: Boolean(payload.shipping_tier)
    });
  }

  if (eventName === 'add_payment_info') {
    checks.push({
      field: 'payment_type',
      description: 'Selected payment method (e.g. Credit Card, PayPal)',
      present: Boolean(payload.payment_type)
    });
  }

  const isValid = checks.every(c => c.present);
  return { checks, isValid };
}

const EVENT_EXPLANATIONS: Record<GA4EventType, string> = {
  view_item_list: 'Triggered when a user views a list of items/catalog. Helps measure catalog impression rate and category popularity.',
  select_item: 'Triggered when a user clicks on an item from a list/catalog. Crucial for measuring product click-through rates (CTR).',
  view_item: 'Triggered when a user views a product detail page or modal. Measures item engagement and detail view conversion.',
  add_to_cart: 'Triggered when a user adds items to cart. Key conversion micro-goal indicating purchase intent.',
  remove_from_cart: 'Triggered when an item is removed from the cart. Monitors cart abandonment and product friction points.',
  view_cart: 'Triggered when a user opens or navigates to the shopping cart drawer/page.',
  begin_checkout: 'Triggered when the user initiates the checkout funnel process.',
  add_shipping_info: 'Triggered when the user submits or selects their shipping options during checkout.',
  add_payment_info: 'Triggered when the user selects or submits payment method information.',
  purchase: 'Triggered when a transaction is successfully completed. The primary macro-conversion event with full revenue reporting.'
};

export function logEcommerceEvent(
  eventName: GA4EventType,
  ecommercePayload: GA4EcommercePayload
): TrackedEvent {
  // Reset previous ecommerce object on window.dataLayer before pushing new event (GA4 best practice!)
  const dataLayerPush = {
    event: eventName,
    ecommerce: ecommercePayload
  };

  if (typeof window !== 'undefined') {
    (window as any).dataLayer = (window as any).dataLayer || [];
    // GA4 Best Practice: clear previous ecommerce object to prevent parameter leaking
    (window as any).dataLayer.push({ ecommerce: null });
    (window as any).dataLayer.push(dataLayerPush);
  }

  const { checks, isValid } = validateGA4Payload(eventName, ecommercePayload);

  const newTrackedEvent: TrackedEvent = {
    id: `evt_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
    timestamp: new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit', fractionalSecondDigits: 3 }),
    eventName,
    dataLayerPayload: dataLayerPush,
    explanation: EVENT_EXPLANATIONS[eventName] || 'GA4 Ecommerce Data Layer Event.',
    requiredFields: checks,
    isValid
  };

  // Store in Session History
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
