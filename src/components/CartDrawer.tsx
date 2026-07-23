import React, { useEffect } from 'react';
import { CartItem } from '../types';
import { X, Trash2, ShoppingBag, ArrowRight, Zap, ShieldCheck } from 'lucide-react';
import { logEcommerceEvent, formatCartItemsToGA4Items } from '../utils/tracking';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (index: number, newQty: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
}) => {
  if (!isOpen) return null;

  // Trigger view_cart event when opened
  useEffect(() => {
    if (cartItems.length > 0) {
      const ga4Items = formatCartItemsToGA4Items(cartItems);
      const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

      logEcommerceEvent('view_cart', {
        currency: 'USD',
        value: subtotal,
        items: ga4Items
      });
    }
  }, [isOpen]);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleCheckoutClick = () => {
    onProceedToCheckout();
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/80 backdrop-blur-sm animate-fade-in">
      
      {/* Drawer Container */}
      <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl relative">
        
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between bg-slate-950/50">
          <div className="flex items-center space-x-2">
            <ShoppingBag className="w-5 h-5 text-indigo-400" />
            <h2 className="text-lg font-bold text-white">Your Shopping Cart</h2>
            <span className="bg-indigo-950 text-indigo-300 font-mono text-xs px-2 py-0.5 rounded-full border border-indigo-800">
              {cartItems.reduce((acc, i) => acc + i.quantity, 0)} items
            </span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tracking Event Banner */}
        <div className="bg-indigo-950/50 px-4 py-2 border-b border-indigo-900/50 flex items-center gap-2 text-xs text-indigo-300">
          <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0" />
          <span>Event <code className="font-mono text-indigo-200">view_cart</code> was pushed to <code className="font-mono text-indigo-200">window.dataLayer</code></span>
        </div>

        {/* Cart Item List */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cartItems.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center p-8 text-slate-400 space-y-3">
              <div className="w-16 h-16 rounded-full bg-slate-800 flex items-center justify-center text-slate-500">
                <ShoppingBag className="w-8 h-8" />
              </div>
              <h3 className="text-base font-semibold text-slate-200">Your cart is empty</h3>
              <p className="text-xs text-slate-400 max-w-xs">
                Add products from the catalog to trigger GA4 <code className="text-indigo-400 font-mono">add_to_cart</code> and test the checkout funnel.
              </p>
            </div>
          ) : (
            cartItems.map((item, idx) => {
              const variantStr = Object.entries(item.selectedVariants)
                .map(([k, v]) => `${k}: ${v}`)
                .join(', ');

              return (
                <div
                  key={idx}
                  className="bg-slate-950/60 p-3 rounded-xl border border-slate-800 flex items-center gap-3 relative group"
                >
                  <img
                    src={item.product.image}
                    alt={item.product.name}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 object-cover rounded-lg bg-slate-900 border border-slate-800 shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <h4 className="text-xs font-semibold text-white truncate">{item.product.name}</h4>
                    {variantStr && (
                      <p className="text-[11px] text-slate-400 font-mono mt-0.5">{variantStr}</p>
                    )}
                    <p className="text-xs font-bold text-indigo-300 mt-1">
                      ${item.product.price.toFixed(2)}
                    </p>
                  </div>

                  {/* Quantity Controls */}
                  <div className="flex items-center space-x-1.5 bg-slate-900 p-1 rounded-lg border border-slate-800">
                    <button
                      onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold flex items-center justify-center"
                    >
                      -
                    </button>
                    <span className="text-xs font-mono font-bold text-white w-4 text-center">{item.quantity}</span>
                    <button
                      onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                      className="w-6 h-6 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-bold flex items-center justify-center"
                    >
                      +
                    </button>
                  </div>

                  {/* Remove Button */}
                  <button
                    onClick={() => onRemoveItem(idx)}
                    title="Remove item (triggers remove_from_cart)"
                    className="p-1.5 text-slate-500 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              );
            })
          )}
        </div>

        {/* Footer & Checkout Action */}
        {cartItems.length > 0 && (
          <div className="p-4 sm:p-5 border-t border-slate-800 bg-slate-950 space-y-4">
            
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal</span>
                <span className="font-mono text-slate-200">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Estimated Tax (8%)</span>
                <span className="font-mono text-slate-200">${(subtotal * 0.08).toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-slate-400">
                <span>Shipping</span>
                <span className="text-emerald-400 font-medium">Free</span>
              </div>
              <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-white">
                <span>Total</span>
                <span className="font-mono text-indigo-300">${(subtotal * 1.08).toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutClick}
              id="btn-proceed-to-checkout"
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3 px-4 rounded-xl shadow-lg shadow-indigo-600/25 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
            >
              <span>Begin Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-slate-500 text-center">
              <ShieldCheck className="w-3.5 h-3.5 text-slate-400" />
              <span>Checkout will trigger <code className="text-indigo-400 font-mono">begin_checkout</code> GA4 event</span>
            </div>

          </div>
        )}

      </div>
    </div>
  );
};
