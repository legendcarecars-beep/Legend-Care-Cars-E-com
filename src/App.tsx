import React, { useState, useEffect } from 'react';
import { Product, CartItem, TrackedEvent, PageView, Order } from './types';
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
import { Footer } from './components/Footer';
import { HeroBanner } from './components/HeroBanner';
import { ProductGrid } from './components/ProductGrid';
import { ProductDetailPage } from './components/ProductDetailPage';
import { CartPage } from './components/CartPage';
import { CheckoutPage } from './components/CheckoutPage';
import { ThankYouPage } from './components/ThankYouPage';
import { AboutPage } from './components/AboutPage';
import { ContactPage } from './components/ContactPage';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal } from './components/AuthModal';
import { GtmSetupModal } from './components/GtmSetupModal';
import { TrackingConsole } from './components/TrackingConsole';
import { FunnelProgress } from './components/FunnelProgress';

import { CheckCircle2, Sparkles, Tag, ShieldCheck, ArrowRight } from 'lucide-react';

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageView>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');

  // Completed Order State for Thank You page
  const [lastOrder, setLastOrder] = useState<Order | null>(null);

  // User Auth State
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);

  // Applied Coupon State
  const [appliedCoupon, setAppliedCoupon] = useState<string | undefined>(undefined);
  const [discountAmount, setDiscountAmount] = useState<number>(0);

  // Drawer / Modal toggles
  const [isCartDrawerOpen, setIsCartDrawerOpen] = useState<boolean>(false);
  const [isConsoleOpen, setIsConsoleOpen] = useState<boolean>(true); // Open DataLayer Inspector by default for learning!
  const [isGtmConfigOpen, setIsGtmConfigOpen] = useState<boolean>(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState<boolean>(false);

  // Tracked Events History
  const [trackedEvents, setTrackedEvents] = useState<TrackedEvent[]>([]);

  // Toast Notifications
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3000);
  };

  // Subscribe to tracking events
  useEffect(() => {
    setTrackedEvents(getEventHistory());
    const unsubscribe = subscribeToEvents(() => {
      setTrackedEvents(getEventHistory());
    });
    return () => unsubscribe();
  }, []);

  // Navigation Handler
  const handleNavigate = (page: PageView, category?: string) => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    }
  };

  // Select Product (Opens Detail View and triggers select_item)
  const handleSelectProduct = (product: Product, index: number) => {
    const ga4Item = formatProductToGA4Item(product, index + 1);

    logEcommerceEvent('select_item', {
      item_list_id: 'featured_catalog',
      item_list_name: 'Catalog List',
      items: [ga4Item]
    });

    setSelectedProductId(product.id);
    setCurrentPage('product_detail');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Add To Cart
  const handleAddToCart = (product: Product, selectedVariants: Record<string, string>, quantity: number) => {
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

  // Update Cart Quantity
  const handleUpdateCartQty = (idx: number, newQty: number) => {
    if (newQty <= 0) {
      handleRemoveCartItem(idx);
      return;
    }
    const item = cartItems[idx];
    if (!item) return;

    // Log micro add/remove
    if (newQty > item.quantity) {
      logEcommerceEvent('add_to_cart', {
        currency: item.product.currency,
        value: item.product.price * (newQty - item.quantity),
        items: [formatProductToGA4Item(item.product, 0, newQty - item.quantity)]
      });
    } else {
      logEcommerceEvent('remove_from_cart', {
        currency: item.product.currency,
        value: item.product.price * (item.quantity - newQty),
        items: [formatProductToGA4Item(item.product, 0, item.quantity - newQty)]
      });
    }

    const updated = [...cartItems];
    updated[idx].quantity = newQty;
    setCartItems(updated);
  };

  // Remove Item From Cart
  const handleRemoveCartItem = (idx: number) => {
    const itemToRemove = cartItems[idx];
    if (!itemToRemove) return;

    logEcommerceEvent('remove_from_cart', {
      currency: itemToRemove.product.currency,
      value: itemToRemove.product.price * itemToRemove.quantity,
      items: [formatProductToGA4Item(itemToRemove.product, 0, itemToRemove.quantity)]
    });

    const updated = cartItems.filter((_, i) => i !== idx);
    setCartItems(updated);
    showToast(`Removed ${itemToRemove.product.name}. Event 'remove_from_cart' logged.`);
  };

  // Proceed To Checkout
  const handleProceedToCheckout = (coupon?: string, discountVal: number = 0) => {
    setAppliedCoupon(coupon);
    setDiscountAmount(discountVal);
    setIsCartDrawerOpen(false);
    handleNavigate('checkout');
  };

  // Order Complete
  const handleOrderComplete = (order: Order) => {
    setLastOrder(order);
    setCartItems([]);
    handleNavigate('thank_you');
    showToast(`Order complete! GA4 'purchase' macro-conversion event logged.`);
  };

  const handleClearLogs = () => {
    clearEventHistory();
    setTrackedEvents([]);
    showToast('Cleared tracking history logs.');
  };

  const selectedProduct = PRODUCTS.find(p => p.id === selectedProductId) || PRODUCTS[0];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col font-sans antialiased selection:bg-blue-600 selection:text-white">
      
      {/* Top Navigation */}
      <Navbar
        cartItems={cartItems}
        currentPage={currentPage}
        onNavigate={handleNavigate}
        onOpenCart={() => setIsCartDrawerOpen(true)}
        onOpenConsole={() => setIsConsoleOpen(!isConsoleOpen)}
        onOpenGtmConfig={() => setIsGtmConfigOpen(true)}
        onOpenAuth={() => setIsAuthModalOpen(true)}
        isConsoleOpen={isConsoleOpen}
        eventCount={trackedEvents.length}
        user={user}
      />

      {/* Visual Funnel Step Progress Bar */}
      <FunnelProgress events={trackedEvents} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white border border-slate-700 px-4 py-3 rounded-2xl shadow-2xl text-xs font-semibold flex items-center gap-2 animate-bounce">
          <CheckCircle2 className="w-4 h-4 text-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Main Page View Container */}
      <main className={`flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 ${isConsoleOpen ? 'pb-[520px]' : 'pb-12'}`}>
        
        {/* PAGE 1: HOME PAGE */}
        {currentPage === 'home' && (
          <div className="space-y-10">
            {/* Promotional Hero Banner */}
            <HeroBanner onNavigate={handleNavigate} />

            {/* Featured Product Grid (Top 8 Items) */}
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-slate-200 pb-3">
                <div>
                  <h2 className="text-xl font-black text-slate-900">Featured Technology & Audio</h2>
                  <p className="text-xs text-slate-500">Explore demo products to trigger view_item and add_to_cart events</p>
                </div>
                <button
                  onClick={() => handleNavigate('shop')}
                  className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
                >
                  <span>View All 24 Products</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              <ProductGrid
                onSelectProduct={handleSelectProduct}
                onAddToCart={(p) => handleAddToCart(p, {}, 1)}
                initialCategory={selectedCategory}
              />
            </div>
          </div>
        )}

        {/* PAGE 2: PRODUCT LISTING / CATALOG PAGE */}
        {currentPage === 'shop' && (
          <div className="space-y-6">
            <div className="border-b border-slate-200 pb-3">
              <h1 className="text-2xl font-extrabold text-slate-900">Product Store Catalog</h1>
              <p className="text-xs text-slate-500">24 high-performance demo products for GA4 conversion funnel testing</p>
            </div>

            <ProductGrid
              onSelectProduct={handleSelectProduct}
              onAddToCart={(p) => handleAddToCart(p, {}, 1)}
              initialCategory={selectedCategory}
            />
          </div>
        )}

        {/* PAGE 3: PRODUCT DETAIL PAGE */}
        {currentPage === 'product_detail' && (
          <ProductDetailPage
            product={selectedProduct}
            onAddToCart={handleAddToCart}
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE 4: CART PAGE */}
        {currentPage === 'cart' && (
          <CartPage
            cart={cartItems}
            onUpdateQuantity={handleUpdateCartQty}
            onRemoveItem={handleRemoveCartItem}
            onProceedToCheckout={handleProceedToCheckout}
            onNavigate={handleNavigate}
          />
        )}

        {/* PAGE 5: CHECKOUT PAGE */}
        {currentPage === 'checkout' && (
          <CheckoutPage
            cart={cartItems}
            couponCode={appliedCoupon}
            discountAmount={discountAmount}
            onOrderComplete={handleOrderComplete}
            onBackToCart={() => handleNavigate('cart')}
          />
        )}

        {/* PAGE 6: ORDER SUCCESS / THANK YOU PAGE */}
        {currentPage === 'thank_you' && lastOrder && (
          <ThankYouPage order={lastOrder} onNavigate={handleNavigate} />
        )}

        {/* PAGE 7: ABOUT PAGE */}
        {currentPage === 'about' && (
          <AboutPage onNavigate={handleNavigate} />
        )}

        {/* PAGE 8: CONTACT PAGE */}
        {currentPage === 'contact' && (
          <ContactPage onNavigate={handleNavigate} />
        )}

      </main>

      {/* Footer */}
      <Footer onNavigate={handleNavigate} onOpenGtmModal={() => setIsGtmConfigOpen(true)} />

      {/* Drawers & Modals */}
      <CartDrawer
        isOpen={isCartDrawerOpen}
        onClose={() => setIsCartDrawerOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateCartQty}
        onRemoveItem={handleRemoveCartItem}
        onProceedToCheckout={() => handleProceedToCheckout()}
      />

      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        onUserLoggedIn={(u) => setUser(u)}
      />

      <GtmSetupModal
        isOpen={isGtmConfigOpen}
        onClose={() => setIsGtmConfigOpen(false)}
      />

      {/* Real-time DataLayer Event Inspector */}
      <TrackingConsole
        isOpen={isConsoleOpen}
        onClose={() => setIsConsoleOpen(false)}
        events={trackedEvents}
        onClearLogs={handleClearLogs}
      />

    </div>
  );
}
