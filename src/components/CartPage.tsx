import React, { useState, useEffect } from 'react';
import { CartItem, PageView } from '../types';
import { logEcommerceEvent, formatCartItemsToGA4Items } from '../utils/tracking';
import { ShoppingBag, Trash2, Tag, ArrowRight, ArrowLeft, ShieldCheck, Check, Sparkles } from 'lucide-react';

interface CartPageProps {
  cart: CartItem[];
  onUpdateQuantity: (index: number, quantity: number) => void;
  onRemoveItem: (index: number) => void;
  onProceedToCheckout: (appliedCoupon?: string, discountAmount?: number) => void;
  onNavigate: (page: PageView) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  onUpdateQuantity,
  onRemoveItem,
  onProceedToCheckout,
  onNavigate,
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponError, setCouponError] = useState('');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal > 99 || subtotal === 0 ? 0 : 9.99;
  const tax = subtotal * 0.08; // 8% estimated tax
  const total = Math.max(0, subtotal - couponDiscount + shipping + tax);

  useEffect(() => {
    if (cart.length > 0) {
      logEcommerceEvent('view_cart', {
        currency: 'USD',
        value: subtotal,
        items: formatCartItemsToGA4Items(cart)
      });
    }
  }, [cart]);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    setCouponError('');
    const code = couponCode.trim().toUpperCase();

    if (code === 'SAVE10') {
      const discount = subtotal * 0.10;
      setCouponDiscount(discount);
      setAppliedCoupon('SAVE10 (10% Off)');
    } else if (code === 'WELCOME20') {
      const discount = 20;
      setCouponDiscount(Math.min(subtotal, discount));
      setAppliedCoupon('WELCOME20 ($20 Off)');
    } else if (code === 'CRO_LAB') {
      const discount = subtotal * 0.15;
      setCouponDiscount(discount);
      setAppliedCoupon('CRO_LAB (15% Off Special)');
    } else {
      setCouponError('Invalid coupon code. Try SAVE10, WELCOME20, or CRO_LAB.');
    }
  };

  const handleCheckoutClick = () => {
    onProceedToCheckout(appliedCoupon || undefined, couponDiscount);
  };

  if (cart.length === 0) {
    return (
      <div className="w-full bg-white border border-slate-200 rounded-3xl p-12 text-center space-y-5 my-8 shadow-sm">
        <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-2xl flex items-center justify-center mx-auto">
          <ShoppingBag className="w-8 h-8" />
        </div>
        <h2 className="text-xl font-bold text-slate-900">Your Cart is Empty</h2>
        <p className="text-xs text-slate-500 max-w-md mx-auto">
          Explore our store catalog of 24 high-performance demo products to test add_to_cart and checkout funnel analytics.
        </p>
        <button
          onClick={() => onNavigate('shop')}
          className="px-6 py-3 bg-blue-600 text-white text-xs font-bold rounded-xl shadow-md shadow-blue-600/20 hover:bg-blue-500 transition-all cursor-pointer inline-flex items-center gap-2"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Start Shopping</span>
        </button>
      </div>
    );
  }

  return (
    <div className="w-full space-y-8 pb-16">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Shopping Cart</h1>
          <p className="text-xs text-slate-500">Review your selected items before proceeding to checkout</p>
        </div>
        <button
          onClick={() => onNavigate('shop')}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Continue Shopping</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Item List */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map((item, idx) => (
            <div
              key={idx}
              className="bg-white border border-slate-200 rounded-2xl p-4 md:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm hover:border-slate-300 transition-all"
            >
              {/* Product Info */}
              <div className="flex items-center gap-4">
                <img
                  src={item.product.image}
                  alt={item.product.name}
                  className="w-20 h-20 object-cover rounded-xl border border-slate-100 bg-slate-50 shrink-0"
                />
                <div className="space-y-1">
                  <span className="text-[10px] font-bold text-blue-600 uppercase tracking-wider">
                    {item.product.brand}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 line-clamp-1">{item.product.name}</h3>
                  <div className="text-xs text-slate-400 font-mono">SKU: {item.product.sku}</div>
                  {item.selectedVariants && Object.keys(item.selectedVariants).length > 0 && (
                    <div className="text-xs text-slate-500">
                      Variant: <span className="font-semibold text-slate-700">{Object.values(item.selectedVariants).join(', ')}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Quantity & Controls */}
              <div className="flex items-center justify-between sm:justify-end gap-6 w-full sm:w-auto pt-2 sm:pt-0 border-t sm:border-t-0 border-slate-100">
                <div className="flex items-center border border-slate-200 rounded-xl bg-slate-50 overflow-hidden">
                  <button
                    onClick={() => onUpdateQuantity(idx, item.quantity - 1)}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    -
                  </button>
                  <span className="px-3 py-1.5 text-xs font-bold text-slate-900 min-w-8 text-center">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() => onUpdateQuantity(idx, item.quantity + 1)}
                    className="px-3 py-1.5 text-slate-600 hover:bg-slate-200 text-xs font-bold transition-colors cursor-pointer"
                  >
                    +
                  </button>
                </div>

                <div className="text-right">
                  <div className="text-sm font-black text-slate-900">
                    ${(item.product.price * item.quantity).toFixed(2)}
                  </div>
                  <div className="text-[11px] text-slate-400 font-mono">${item.product.price.toFixed(2)} each</div>
                </div>

                <button
                  onClick={() => onRemoveItem(idx)}
                  className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                  title="Remove Item"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}

          {/* GA4 Event Callout */}
          <div className="bg-blue-50/60 border border-blue-200/80 rounded-2xl p-4 text-xs text-blue-900 flex items-start gap-3">
            <Sparkles className="w-5 h-5 text-blue-600 shrink-0 mt-0.5" />
            <div>
              <div className="font-bold">GA4 Cart Telemetry Active</div>
              <div className="text-blue-700/90 text-[11px] mt-0.5">
                Updating item quantities triggers <code className="font-mono bg-blue-100 px-1 py-0.5 rounded">add_to_cart</code> / <code className="font-mono bg-blue-100 px-1 py-0.5 rounded">remove_from_cart</code>. Removing items triggers <code className="font-mono bg-blue-100 px-1 py-0.5 rounded">remove_from_cart</code> with full item parameter array.
              </div>
            </div>
          </div>
        </div>

        {/* Order Summary & Coupon Column */}
        <div className="space-y-6">
          {/* Coupon Code Card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 space-y-3 shadow-sm">
            <h3 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
              <Tag className="w-4 h-4 text-blue-600" />
              <span>Apply Coupon Code</span>
            </h3>

            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <input
                type="text"
                value={couponCode}
                onChange={(e) => setCouponCode(e.target.value)}
                placeholder="SAVE10, WELCOME20"
                className="flex-1 px-3 py-2 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 uppercase font-mono focus:outline-none focus:border-blue-500"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-slate-900 hover:bg-blue-600 text-white text-xs font-bold rounded-xl transition-all cursor-pointer"
              >
                Apply
              </button>
            </form>

            {appliedCoupon && (
              <div className="text-xs text-emerald-700 bg-emerald-50 border border-emerald-200 p-2.5 rounded-xl font-medium flex items-center justify-between">
                <span>Applied: {appliedCoupon}</span>
                <span className="font-bold">-${couponDiscount.toFixed(2)}</span>
              </div>
            )}

            {couponError && <p className="text-xs text-rose-600 font-medium">{couponError}</p>}
          </div>

          {/* Order Summary Totals */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Order Summary</h3>

            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex justify-between">
                <span>Subtotal ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>

              {couponDiscount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Coupon Discount</span>
                  <span>-${couponDiscount.toFixed(2)}</span>
                </div>
              )}

              <div className="flex justify-between">
                <span>Estimated Shipping</span>
                <span className="font-bold text-slate-900">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
              </div>

              <div className="flex justify-between">
                <span>Estimated Tax (8%)</span>
                <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
              </div>

              <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-extrabold text-slate-900">
                <span>Order Total</span>
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              onClick={handleCheckoutClick}
              className="w-full py-4 bg-blue-600 hover:bg-blue-500 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <div className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
              <span>Triggers <code className="font-mono text-slate-600">begin_checkout</code> GA4 event</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
