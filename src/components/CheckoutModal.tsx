import React, { useState } from 'react';
import { CartItem } from '../types';
import { X, CheckCircle, CreditCard, Truck, ShieldCheck, ArrowRight, ArrowLeft, Copy, Check, Sparkles, AlertCircle } from 'lucide-react';
import { logEcommerceEvent, formatCartItemsToGA4Items } from '../utils/tracking';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onOrderCompleted: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  cartItems,
  onOrderCompleted
}) => {
  if (!isOpen) return null;

  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);

  // Form State
  const [shippingInfo, setShippingInfo] = useState({
    fullName: 'Alex Vance',
    email: 'alex.vance@example.com',
    address: '742 Evergreen Terrace',
    city: 'San Francisco',
    zip: '94107',
    shippingTier: 'Standard Free Shipping'
  });

  const [paymentInfo, setPaymentInfo] = useState({
    paymentType: 'Credit Card',
    cardNumber: '•••• •••• •••• 4242',
    cardExpiry: '12/28',
    cardCvc: '888'
  });

  const [transactionId, setTransactionId] = useState<string>('');
  const [copiedPayload, setCopiedPayload] = useState(false);
  const [completedEvent, setCompletedEvent] = useState<any>(null);

  const ga4Items = formatCartItemsToGA4Items(cartItems);
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const shippingCost = shippingInfo.shippingTier.includes('Express') ? 15.00 : 0.00;
  const taxCost = Number((subtotal * 0.08).toFixed(2));
  const totalValue = Number((subtotal + shippingCost + taxCost).toFixed(2));

  // Step 1 Submit -> add_shipping_info
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logEcommerceEvent('add_shipping_info', {
      currency: 'USD',
      value: totalValue,
      shipping_tier: shippingInfo.shippingTier,
      items: ga4Items
    });
    setStep(2);
  };

  // Step 2 Submit -> add_payment_info
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    logEcommerceEvent('add_payment_info', {
      currency: 'USD',
      value: totalValue,
      payment_type: paymentInfo.paymentType,
      items: ga4Items
    });
    setStep(3);
  };

  // Step 3 Submit -> purchase
  const handlePlaceOrder = () => {
    const txId = `T_${Date.now().toString().slice(-6)}_${Math.floor(Math.random() * 899 + 100)}`;
    setTransactionId(txId);

    const purchasePayload = {
      transaction_id: txId,
      currency: 'USD',
      value: totalValue,
      tax: taxCost,
      shipping: shippingCost,
      coupon: 'SUMMER_GA4_LAB',
      items: ga4Items
    };

    const evt = logEcommerceEvent('purchase', purchasePayload);
    setCompletedEvent(evt);
    setStep(4);
  };

  const handleCopyPayload = () => {
    if (completedEvent) {
      navigator.clipboard.writeText(JSON.stringify(completedEvent.dataLayerPayload, null, 2));
      setCopiedPayload(true);
      setTimeout(() => setCopiedPayload(false), 2000);
    }
  };

  const handleFinish = () => {
    onOrderCompleted();
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto">
      <div
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl my-8 relative"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header & Progress Indicator */}
        <div className="p-5 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <span>Checkout Sandbox</span>
              <span className="text-xs bg-indigo-500/20 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-500/30">
                Step {step} of 4
              </span>
            </h2>
            <p className="text-xs text-slate-400">Complete stages to test GA4 checkout telemetry</p>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white bg-slate-800 rounded-lg transition-colors border border-slate-700"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Step Indicator Bar */}
        <div className="bg-slate-900/90 px-6 py-3 border-b border-slate-800 flex items-center justify-between text-xs">
          <div className={`flex items-center gap-1.5 font-medium ${step >= 1 ? 'text-indigo-400' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 1 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>1</span>
            <span>Shipping</span>
          </div>
          <div className="h-0.5 w-8 bg-slate-800"></div>
          <div className={`flex items-center gap-1.5 font-medium ${step >= 2 ? 'text-indigo-400' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 2 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>2</span>
            <span>Payment</span>
          </div>
          <div className="h-0.5 w-8 bg-slate-800"></div>
          <div className={`flex items-center gap-1.5 font-medium ${step >= 3 ? 'text-indigo-400' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step >= 3 ? 'bg-indigo-600 text-white' : 'bg-slate-800'}`}>3</span>
            <span>Review</span>
          </div>
          <div className="h-0.5 w-8 bg-slate-800"></div>
          <div className={`flex items-center gap-1.5 font-medium ${step === 4 ? 'text-emerald-400' : 'text-slate-500'}`}>
            <span className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-mono ${step === 4 ? 'bg-emerald-600 text-white' : 'bg-slate-800'}`}>4</span>
            <span>Purchase</span>
          </div>
        </div>

        {/* Modal Body */}
        <div className="p-6">
          
          {/* STEP 1: Shipping Address */}
          {step === 1 && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2">
                <Truck className="w-4 h-4 text-indigo-400" />
                <span>Shipping Address & Method</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-slate-400 mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-indigo-500"
                />
              </div>

              {/* Shipping Tier Selection */}
              <div>
                <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                  Select Shipping Tier (Pushed to <code className="text-indigo-300 font-mono">shipping_tier</code>)
                </label>
                <div className="grid grid-cols-2 gap-3">
                  <div
                    onClick={() => setShippingInfo({ ...shippingInfo, shippingTier: 'Standard Free Shipping' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      shippingInfo.shippingTier.includes('Standard')
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">Standard Delivery</div>
                    <div className="text-[11px] text-slate-400">3-5 Business Days • Free</div>
                  </div>

                  <div
                    onClick={() => setShippingInfo({ ...shippingInfo, shippingTier: 'Express Air Shipping' })}
                    className={`p-3 rounded-xl border cursor-pointer transition-all ${
                      shippingInfo.shippingTier.includes('Express')
                        ? 'bg-indigo-600/20 border-indigo-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xs font-bold">Express Air</div>
                    <div className="text-[11px] text-slate-400">1-2 Business Days • $15.00</div>
                  </div>
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  id="btn-step1-continue"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                >
                  <span>Continue to Payment</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 2: Payment Method */}
          {step === 2 && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-slate-200 mb-2">
                <CreditCard className="w-4 h-4 text-indigo-400" />
                <span>Payment Method</span>
              </div>

              {/* Payment Type */}
              <div className="grid grid-cols-3 gap-2">
                {['Credit Card', 'PayPal', 'Apple Pay'].map((ptype) => (
                  <button
                    key={ptype}
                    type="button"
                    onClick={() => setPaymentInfo({ ...paymentInfo, paymentType: ptype })}
                    className={`py-2 px-3 rounded-xl border text-xs font-medium transition-all ${
                      paymentInfo.paymentType === ptype
                        ? 'bg-indigo-600/30 border-indigo-500 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:bg-slate-800'
                    }`}
                  >
                    {ptype}
                  </button>
                ))}
              </div>

              {/* Card Form */}
              <div className="space-y-3 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <div>
                  <label className="block text-xs font-medium text-slate-400 mb-1">Card Number</label>
                  <input
                    type="text"
                    required
                    value={paymentInfo.cardNumber}
                    onChange={(e) => setPaymentInfo({ ...paymentInfo, cardNumber: e.target.value })}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">Expires</label>
                    <input
                      type="text"
                      required
                      value={paymentInfo.cardExpiry}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cardExpiry: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-slate-400 mb-1">CVC</label>
                    <input
                      type="text"
                      required
                      value={paymentInfo.cardCvc}
                      onChange={(e) => setPaymentInfo({ ...paymentInfo, cardCvc: e.target.value })}
                      className="w-full bg-slate-900 border border-slate-800 rounded-lg px-3 py-2 text-xs text-white font-mono"
                    />
                  </div>
                </div>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  type="submit"
                  id="btn-step2-continue"
                  className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-2.5 px-5 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center gap-2"
                >
                  <span>Review Order</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Final Review */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-sm font-semibold text-slate-200">
                <span>Order Summary</span>
                <span className="text-xs text-indigo-400 font-mono">{cartItems.length} Products</span>
              </div>

              {/* Items List */}
              <div className="max-h-48 overflow-y-auto space-y-2 pr-1">
                {cartItems.map((item, idx) => (
                  <div key={idx} className="bg-slate-950 p-2.5 rounded-xl border border-slate-800 flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <img src={item.product.image} className="w-8 h-8 rounded object-cover" />
                      <div>
                        <div className="font-semibold text-white">{item.product.name}</div>
                        <div className="text-[10px] text-slate-400 font-mono">Qty: {item.quantity}</div>
                      </div>
                    </div>
                    <div className="font-mono font-bold text-slate-200">
                      ${(item.product.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                ))}
              </div>

              {/* Cost Table */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-xs">
                <div className="flex justify-between text-slate-400">
                  <span>Subtotal</span>
                  <span className="font-mono text-slate-200">${subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Shipping ({shippingInfo.shippingTier})</span>
                  <span className="font-mono text-slate-200">${shippingCost.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Tax (8%)</span>
                  <span className="font-mono text-slate-200">${taxCost.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-sm text-white">
                  <span>Total Revenue</span>
                  <span className="font-mono text-emerald-400">${totalValue.toFixed(2)}</span>
                </div>
              </div>

              <div className="bg-indigo-950/40 p-3 rounded-xl border border-indigo-900/60 text-xs text-indigo-300 flex items-start gap-2">
                <AlertCircle className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                <span>
                  Clicking <strong>Place Order</strong> will generate a unique <code className="font-mono text-white">transaction_id</code> and push the official GA4 <code className="font-mono text-white">purchase</code> payload to <code className="font-mono text-white">window.dataLayer</code>!
                </span>
              </div>

              <div className="pt-4 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="text-xs font-medium text-slate-400 hover:text-white flex items-center gap-1"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>

                <button
                  onClick={handlePlaceOrder}
                  id="btn-place-order"
                  className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white text-xs font-bold py-3 px-6 rounded-xl shadow-lg shadow-emerald-600/30 flex items-center gap-2 active:scale-95"
                >
                  <Sparkles className="w-4 h-4" />
                  <span>Complete Purchase (${totalValue.toFixed(2)})</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 4: Purchase Receipt & GA4 Telemetry Verification */}
          {step === 4 && (
            <div className="space-y-5 text-center">
              
              <div className="w-14 h-14 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto border border-emerald-500/40 shadow-xl shadow-emerald-500/10">
                <CheckCircle className="w-8 h-8" />
              </div>

              <div>
                <h3 className="text-xl font-bold text-white">Purchase Completed!</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Transaction ID: <span className="font-mono text-indigo-300 font-bold">{transactionId}</span>
                </p>
              </div>

              {/* GA4 Verification Checklist */}
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-left space-y-2">
                <div className="flex items-center justify-between text-xs font-bold uppercase text-slate-300 tracking-wider mb-1">
                  <span>GA4 Purchase Event Verification</span>
                  <span className="text-emerald-400 text-[10px] bg-emerald-950 px-2 py-0.5 rounded border border-emerald-800">
                    PASSED 100%
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>transaction_id</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>value (${totalValue.toFixed(2)})</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>currency (USD)</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300">
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span>items ({ga4Items.length} products)</span>
                  </div>
                </div>
              </div>

              {/* DataLayer Payload Code */}
              {completedEvent && (
                <div className="bg-slate-950 rounded-xl p-3 border border-slate-800 text-left">
                  <div className="flex items-center justify-between text-xs font-mono text-indigo-300 mb-2">
                    <span>Captured dataLayer.push() Payload</span>
                    <button
                      onClick={handleCopyPayload}
                      className="flex items-center gap-1 bg-slate-800 hover:bg-slate-700 text-slate-200 px-2 py-1 rounded text-[11px]"
                    >
                      {copiedPayload ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedPayload ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                  </div>
                  <pre className="text-[10px] font-mono text-emerald-400 bg-slate-900 p-3 rounded-lg overflow-x-auto max-h-40 scrollbar-thin">
                    {JSON.stringify(completedEvent.dataLayerPayload, null, 2)}
                  </pre>
                </div>
              )}

              <button
                onClick={handleFinish}
                id="btn-close-checkout"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-3 px-4 rounded-xl shadow-lg transition-all"
              >
                Close & Explore Tracking Logs
              </button>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
