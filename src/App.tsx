import React, { useState, useEffect } from 'react';
import { Product, CartItem, TrackedEvent } from './types';
import { PRODUCTS } from './data/products';
import {
  logEcommerceEvent,
  formatProductToGA4Item,
  formatCartItemsToGA4Items,
  subscribeToEvents,
  getEventHistory,
  clearEventHistory
} from './utils/tracking';

import { Navbar } from './components/Navbar';
import { ProductCard } from './components/ProductCard';
import { ProductDetailModal } from './components/ProductDetailModal';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { TrackingConsole } from './components/TrackingConsole';
import { FunnelProgress } from './components/FunnelProgress';
import { GtmSetupModal } from './components/GtmSetupModal';

import { Tag, Sparkles, Activity, Eye, ShoppingBag, Terminal, CheckCircle2, Zap } from 'lucide-react';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Modals & Drawers
  const [selectedProduct, setSelectedProduct] = useState<{ product: Product; index: number } | null>(null);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true); // Open by default for tracking learning!
  const [isGtmConfigOpen, setIsGtmConfigOpen] = useState<boolean>(false);

  // Tracked Events History
  const [trackedEvents, setTrackedEvents] = useState<TrackedEvent[]>([]);

  // Toast Notification
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Subscribe to tracking events
  useEffect(() => {
    setTrackedEvents(getEventHistory());
    const unsubscribe = subscribeToEvents((newEvt) => {
      setTrackedEvents(getEventHistory());
    });
    return () => unsubscribe();
  }, []);

  // Fire view_item_list on page load
  useEffect(() => {
    const listValue = PRODUCTS.reduce((acc, p) => acc + p.price, 0);
    const ga4Items = PRODUCTS.map((p, idx) => formatProductToGA4Item(p, idx + 1));

    logEcommerceEvent('view_item_list', {
      currency: 'USD',
      value: listValue,
      item_list_id: 'homepage_featured',
      item_list_name: 'Featured Tech Collection',
      items: ga4Items
    });
  }, []);

  // Filter products by search and category
  const filteredProducts = PRODUCTS.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.category.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = selectedCategory === 'ALL' || p.category === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  // Select Product (Fires select_item)
  const handleSelectProduct = (product: Product, index: number) => {
    const ga4Item = formatProductToGA4Item(product, index + 1);

    logEcommerceEvent('select_item', {
      item_list_id: 'homepage_featured',
      item_list_name: 'Featured Tech Collection',
      items: [ga4Item]
    });

    setSelectedProduct({ product, index });
  };

  // Quick Add to Cart (Fires add_to_cart)
  const handleQuickAddToCart = (product: Product, index: number) => {
    const defaultVariant = product.variants.options[0]?.value || '';
    const variantType = product.variants.type;

    // Check existing
    const existingIndex = cartItems.findIndex(
      ci => ci.product.id === product.id && ci.selectedVariants[variantType] === defaultVariant
    );

    let updatedCart: CartItem[];
    if (existingIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += 1;
    } else {
      updatedCart = [
        ...cartItems,
        {
          product,
          selectedVariants: { [variantType]: defaultVariant },
          quantity: 1
        }
      ];
    }

    setCartItems(updatedCart);

    // Fire GA4 Event
    logEcommerceEvent('add_to_cart', {
      currency: product.currency,
      value: product.price,
      items: [formatProductToGA4Item(product, index + 1, 1, `${variantType}: ${defaultVariant}`)]
    });

    showToast(`Added ${product.name} to cart! Event 'add_to_cart' logged.`);
  };

  // Modal Add To Cart
  const handleModalAddToCart = (
    product: Product,
    selectedVariants: Record<string, string>,
    quantity: number
  ) => {
    const existingIndex = cartItems.findIndex(
      ci => ci.product.id === product.id && JSON.stringify(ci.selectedVariants) === JSON.stringify(selectedVariants)
    );

    let updatedCart: CartItem[];
    if (existingIndex > -1) {
      updatedCart = [...cartItems];
      updatedCart[existingIndex].quantity += quantity;
    } else {
      updatedCart = [...cartItems, { product, selectedVariants, quantity }];
    }

    setCartItems(updatedCart);

    const variantStr = Object.entries(selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');

    logEcommerceEvent('add_to_cart', {
      currency: product.currency,
      value: product.price * quantity,
      items: [formatProductToGA4Item(product, 0, quantity, variantStr)]
    });

    showToast(`Added ${quantity}x ${product.name} to cart! Event 'add_to_cart' logged.`);
  };

  // Cart quantity changes
  const handleUpdateCartQty = (idx: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(idx);
      return;
    }
    const updated = [...cartItems];
    updated[idx].quantity = newQty;
    setCartItems(updated);
  };

  // Remove cart item (Fires remove_from_cart)
  const handleRemoveCartItem = (idx: number) => {
    const itemToRemove = cartItems[idx];
    if (!itemToRemove) return;

    const variantStr = Object.entries(itemToRemove.selectedVariants)
      .map(([k, v]) => `${k}: ${v}`)
      .join(', ');

    logEcommerceEvent('remove_from_cart', {
      currency: itemToRemove.product.currency,
      value: itemToRemove.product.price * itemToRemove.quantity,
      items: [formatProductToGA4Item(itemToRemove.product, 0, itemToRemove.quantity, variantStr)]
    });

    const updated = cartItems.filter((_, i) => i !== idx);
    setCartItems(updated);
    showToast(`Removed ${itemToRemove.product.name}. Event 'remove_from_cart' logged.`);
  };

  // Proceed to Checkout from cart (Fires begin_checkout)
  const handleProceedToCheckout = () => {
    const subtotal = cartItems.reduce((acc, i) => acc + i.product.price * i.quantity, 0);

    logEcommerceEvent('begin_checkout', {
      currency: 'USD',
      value: subtotal,
      items: formatCartItemsToGA4Items(cartItems)
    });

    setIsCartOpen(false);
    setIsCheckoutOpen(true);
  };

  // Order Complete
  const handleOrderCompleted = () => {
    setCartItems([]);
    showToast(`Order complete! GA4 'purchase' event logged with transaction ID.`);
  };

  const handleClearLogs = () => {
    clearEventHistory();
    setTrackedEvents([]);
    showToast('Cleared tracking history logs.');
  };

  const categories = ['ALL', 'Audio & Electronics', 'Wearables', 'Computer Accessories'];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
      
      {/* Navbar */}
      <Navbar
        cartItems={cartItems}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenConsole={() => setIsConsoleOpen(!isConsoleOpen)}
        onOpenGtmConfig={() => setIsGtmConfigOpen(true)}
        isConsoleOpen={isConsoleOpen}
        eventCount={trackedEvents.length}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />

      {/* Visual Funnel Step Progress Bar */}
      <FunnelProgress events={trackedEvents} />

      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-emerald-950 border border-emerald-700 text-emerald-200 px-4 py-2.5 rounded-xl shadow-2xl text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Hero / Learning Introduction Banner */}
      <section className="bg-gradient-to-b from-slate-900 to-slate-950 border-b border-slate-800/80 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-6">
            
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>E-Commerce Telemetry & GA4 Sandbox</span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight leading-tight">
                Master GA4 E-Commerce Tracking Hands-On
              </h1>

              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Interact with the 3 featured products below. Every user action (viewing catalog, inspecting details, selecting variants, adding to cart, checkout steps, and purchase) triggers real-time <code className="text-indigo-300 font-mono">window.dataLayer.push()</code> events in the inspector below.
              </p>

              {/* Quick Feature Badges */}
              <div className="flex flex-wrap gap-2 pt-2 text-xs">
                <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                  ✓ GA4 Standard Schema
                </span>
                <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                  ✓ DataLayer Event Inspector
                </span>
                <span className="bg-slate-950 text-slate-300 px-2.5 py-1 rounded-lg border border-slate-800 font-mono">
                  ✓ 8-Stage Funnel Audit
                </span>
              </div>
            </div>

            {/* Quick Action Button to Open DataLayer Console */}
            <div className="shrink-0 flex flex-col sm:flex-row md:flex-col gap-2 w-full md:w-auto">
              <button
                onClick={() => setIsConsoleOpen(true)}
                className="bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold px-5 py-3 rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 text-xs transition-all"
              >
                <Activity className="w-4 h-4 text-emerald-400" />
                <span>Open DataLayer Console ({trackedEvents.length})</span>
              </button>

              <button
                onClick={() => setIsGtmConfigOpen(true)}
                className="bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold px-5 py-2.5 rounded-xl flex items-center justify-center gap-2 text-xs transition-all"
              >
                <Terminal className="w-4 h-4 text-indigo-400" />
                <span>GTM / GA4 Snippet Setup</span>
              </button>
            </div>

          </div>
        </div>
      </section>

      {/* Main Catalog Content */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 ${isConsoleOpen ? 'pb-[540px]' : 'pb-12'}`}>
        
        {/* Category Filters & Counter */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight">Featured Products (3 Items)</h2>
            <p className="text-xs text-slate-400 mt-0.5">Click any product to inspect parameters or test checkout</p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-1.5 bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-lg font-medium transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-16 bg-slate-900/50 rounded-2xl border border-slate-800 space-y-3">
            <Tag className="w-10 h-10 mx-auto text-slate-600" />
            <h3 className="text-base font-semibold text-slate-300">No products found</h3>
            <p className="text-xs text-slate-500">Try clearing search filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {filteredProducts.map((prod, idx) => (
              <ProductCard
                key={prod.id}
                product={prod}
                index={idx}
                onSelectProduct={handleSelectProduct}
                onQuickAddToCart={handleQuickAddToCart}
              />
            ))}
          </div>
        )}

      </main>

      {/* Modals & Drawers */}
      <ProductDetailModal
        product={selectedProduct?.product || null}
        isOpen={Boolean(selectedProduct)}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleModalAddToCart}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={handleProceedToCheckout}
      />

      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        cartItems={cartItems}
        onOrderCompleted={handleOrderCompleted}
      />

      <GtmSetupModal
        isOpen={isGtmConfigOpen}
        onClose={() => setIsGtmConfigOpen(false)}
      />

      {/* Flagship Tracking Console */}
      <TrackingConsole
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        events={trackedEvents}
        onClearLogs={handleClearLogs}
      />

    </div>
  );
}
