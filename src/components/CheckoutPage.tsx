import React, { useState, useEffect } from 'react';
import { CartItem, CustomerInfo, Order, PageView } from '../types';
import { logEcommerceEvent, formatCartItemsToGA4Items } from '../utils/tracking';
import { ShieldCheck, Truck, CreditCard, Lock, Check, ArrowRight, ArrowLeft } from 'lucide-react';

interface CheckoutPageProps {
  cart: CartItem[];
  couponCode?: string;
  discountAmount?: number;
  onOrderComplete: (order: Order) => void;
  onBackToCart: () => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  cart,
  couponCode,
  discountAmount = 0,
  onOrderComplete,
  onBackToCart,
}) => {
  const [customerInfo, setCustomerInfo] = useState<CustomerInfo>({
    firstName: 'Jane',
    lastName: 'Doe',
    email: 'jane.doe@example.com',
    phone: '+1 (555) 019-2834',
    address: '742 Evergreen Terrace',
    city: 'Springfield',
    state: 'IL',
    zipCode: '62701',
    country: 'United States',
    shippingTier: 'Standard Ground Shipping (2-4 Days)',
    paymentType: 'Credit Card (Stripe Test Sandbox)',
  });

  const [currentStep, setCurrentStep] = useState<'shipping' | 'payment' | 'review'>('shipping');

  const subtotal = cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shippingCost = customerInfo.shippingTier.includes('Express') ? 15 : customerInfo.shippingTier.includes('Overnight') ? 25 : 0;
  const tax = subtotal * 0.08;
  const total = Math.max(0, subtotal - discountAmount + shippingCost + tax);

  useEffect(() => {
    // Trigger begin_checkout event on load
    logEcommerceEvent('begin_checkout', {
      currency: 'USD',
      value: subtotal,
      coupon: couponCode,
      items: formatCartItemsToGA4Items(cart)
    });
  }, []);

  const handleSelectShippingTier = (tier: string) => {
    setCustomerInfo({ ...customerInfo, shippingTier: tier });
    logEcommerceEvent('add_shipping_info', {
      currency: 'USD',
      value: total,
      shipping_tier: tier,
      coupon: couponCode,
      items: formatCartItemsToGA4Items(cart)
    });
  };

  const handleSelectPaymentType = (type: string) => {
    setCustomerInfo({ ...customerInfo, paymentType: type });
    logEcommerceEvent('add_payment_info', {
      currency: 'USD',
      value: total,
      payment_type: type,
      coupon: couponCode,
      items: formatCartItemsToGA4Items(cart)
    });
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();

    const transactionId = `T-${Math.floor(100000 + Math.random() * 900000)}`;

    const newOrder: Order = {
      orderId: transactionId,
      date: new Date().toISOString().split('T')[0],
      items: cart,
      customerInfo,
      subtotal,
      discount: discountAmount,
      shipping: shippingCost,
      tax,
      total,
      couponCode
    };

    // Trigger purchase macro-conversion event
    logEcommerceEvent('purchase', {
      transaction_id: transactionId,
      value: total,
      tax: tax,
      shipping: shippingCost,
      currency: 'USD',
      coupon: couponCode,
      shipping_tier: customerInfo.shippingTier,
      payment_type: customerInfo.paymentType,
      items: formatCartItemsToGA4Items(cart)
    });

    onOrderComplete(newOrder);
  };

  return (
    <div className="w-full space-y-8 pb-20">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-200 pb-4">
        <div>
          <h1 className="text-2xl font-extrabold text-slate-900">Secure Checkout</h1>
          <p className="text-xs text-slate-500">GA4 / GTM E-commerce Conversion Tracking Lab</p>
        </div>
        <button
          onClick={onBackToCart}
          className="text-xs font-bold text-blue-600 hover:text-blue-800 flex items-center gap-1 cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Back to Cart</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Checkout Form */}
        <form onSubmit={handlePlaceOrder} className="lg:col-span-2 space-y-6">
          {/* Section 1: Customer Contact Info */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-900 text-white rounded-full text-xs flex items-center justify-center font-black">1</span>
              <span>Customer Information</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">First Name</label>
                <input
                  type="text"
                  value={customerInfo.firstName}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, firstName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Last Name</label>
                <input
                  type="text"
                  value={customerInfo.lastName}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, lastName: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Email Address</label>
                <input
                  type="email"
                  value={customerInfo.email}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, email: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Phone Number</label>
                <input
                  type="tel"
                  value={customerInfo.phone}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, phone: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
            </div>
          </div>

          {/* Section 2: Shipping Address & Delivery Option */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-900 text-white rounded-full text-xs flex items-center justify-center font-black">2</span>
              <span>Shipping Address & Method</span>
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="text-xs font-semibold text-slate-600 block mb-1">Street Address</label>
                <input
                  type="text"
                  value={customerInfo.address}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, address: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">City</label>
                <input
                  type="text"
                  value={customerInfo.city}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, city: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">State / Province</label>
                <input
                  type="text"
                  value={customerInfo.state}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, state: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">ZIP / Postal Code</label>
                <input
                  type="text"
                  value={customerInfo.zipCode}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, zipCode: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">Country</label>
                <input
                  type="text"
                  value={customerInfo.country}
                  onChange={(e) => setCustomerInfo({ ...customerInfo, country: e.target.value })}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-900 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
            </div>

            {/* Delivery Methods (triggers add_shipping_info) */}
            <div className="pt-2 space-y-2">
              <label className="text-xs font-bold text-slate-900 block">
                Delivery Tier (Triggers <code className="font-mono text-blue-600">add_shipping_info</code>):
              </label>
              {[
                { name: 'Standard Ground Shipping (2-4 Days)', price: 'FREE', costVal: 0 },
                { name: 'Express Air Shipping (1-2 Days)', price: '+$15.00', costVal: 15 },
                { name: 'Overnight Priority Delivery', price: '+$25.00', costVal: 25 },
              ].map((tier) => (
                <div
                  key={tier.name}
                  onClick={() => handleSelectShippingTier(tier.name)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    customerInfo.shippingTier === tier.name
                      ? 'bg-blue-50/80 border-blue-500 text-blue-900 font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <Truck className="w-4 h-4 text-blue-600" />
                    <span className="text-xs">{tier.name}</span>
                  </div>
                  <span className="text-xs font-bold">{tier.price}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider flex items-center gap-2">
              <span className="w-6 h-6 bg-slate-900 text-white rounded-full text-xs flex items-center justify-center font-black">3</span>
              <span>Payment Option</span>
            </h3>

            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-900 block">
                Select Payment Type (Triggers <code className="font-mono text-blue-600">add_payment_info</code>):
              </label>
              {[
                'Credit Card (Stripe Test Sandbox)',
                'PayPal Express Checkout',
                'Google Pay Wallet',
                'Test Order (CRO Demo Sandbox)'
              ].map((method) => (
                <div
                  key={method}
                  onClick={() => handleSelectPaymentType(method)}
                  className={`p-3.5 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
                    customerInfo.paymentType === method
                      ? 'bg-blue-50/80 border-blue-500 text-blue-900 font-semibold'
                      : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard className="w-4 h-4 text-blue-600" />
                    <span className="text-xs">{method}</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase bg-slate-200 text-slate-700 px-2 py-0.5 rounded">
                    Sandbox
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            className="w-full py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base rounded-2xl shadow-lg shadow-emerald-600/30 transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <Lock className="w-5 h-5" />
            <span>Complete Order (${total.toFixed(2)})</span>
          </button>
        </form>

        {/* Order Summary Sidebar */}
        <div className="space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm sticky top-24">
            <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Order Summary ({cart.length} Items)</h3>

            <div className="space-y-3 max-h-60 overflow-y-auto pr-1 scrollbar-thin">
              {cart.map((item, idx) => (
                <div key={idx} className="flex items-center gap-3 text-xs">
                  <img src={item.product.image} alt={item.product.name} className="w-12 h-12 object-cover rounded-lg border border-slate-100 bg-slate-50" />
                  <div className="flex-1 line-clamp-1 font-medium text-slate-800">
                    {item.product.name}
                    <div className="text-[10px] text-slate-400">Qty: {item.quantity}</div>
                  </div>
                  <div className="font-bold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2 text-xs text-slate-600 border-t border-slate-100 pt-3">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span className="font-bold text-slate-900">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-emerald-600 font-medium">
                  <span>Discount ({couponCode})</span>
                  <span>-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span>Shipping ({customerInfo.shippingTier.split('(')[0]})</span>
                <span className="font-bold text-slate-900">${shippingCost.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span>Estimated Tax</span>
                <span className="font-bold text-slate-900">${tax.toFixed(2)}</span>
              </div>

              <div className="border-t border-slate-200 pt-3 flex justify-between text-base font-extrabold text-slate-900">
                <span>Total Amount</span>
                <span className="text-blue-600">${total.toFixed(2)}</span>
              </div>
            </div>

            <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200 text-[11px] text-emerald-900 flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Clicking <strong>Complete Order</strong> will trigger <code className="font-mono bg-emerald-100 px-1 py-0.5 rounded">purchase</code> event.</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
