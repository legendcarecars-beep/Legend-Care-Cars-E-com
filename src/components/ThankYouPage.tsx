import React from 'react';
import { Order, PageView } from '../types';
import { CheckCircle2, ShoppingBag, ShieldCheck, ArrowRight, Copy, Check, FileCode2 } from 'lucide-react';

interface ThankYouPageProps {
  order: Order;
  onNavigate: (page: PageView) => void;
}

export const ThankYouPage: React.FC<ThankYouPageProps> = ({ order, onNavigate }) => {
  const [copiedId, setCopiedId] = React.useState(false);

  const handleCopyId = () => {
    navigator.clipboard.writeText(order.orderId);
    setCopiedId(true);
    setTimeout(() => setCopiedId(false), 2000);
  };

  return (
    <div className="w-full max-w-4xl mx-auto space-y-8 py-8 pb-20">
      {/* Top Banner Card */}
      <div className="bg-white border border-slate-200 rounded-3xl p-8 text-center space-y-4 shadow-sm relative overflow-hidden">
        <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
          <CheckCircle2 className="w-10 h-10" />
        </div>

        <h1 className="text-3xl font-black text-slate-900 tracking-tight">Order Confirmed! Thank You!</h1>
        <p className="text-sm text-slate-600 max-w-lg mx-auto">
          Your order has been successfully placed in our CRO sandbox environment. A confirmation receipt email has been simulated.
        </p>

        {/* Transaction ID Pill */}
        <div className="inline-flex items-center gap-2 bg-slate-100 border border-slate-200 px-4 py-2 rounded-xl text-xs text-slate-800 font-mono">
          <span>Order ID:</span>
          <strong className="text-blue-600 font-bold">{order.orderId}</strong>
          <button onClick={handleCopyId} className="p-1 hover:text-blue-600 transition-colors cursor-pointer">
            {copiedId ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
          </button>
        </div>
      </div>

      {/* GA4 Validation Card */}
      <div className="bg-slate-900 text-white rounded-3xl p-6 md:p-8 space-y-4 shadow-xl border border-slate-800">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2 text-emerald-400 text-sm font-bold">
            <ShieldCheck className="w-5 h-5" />
            <span>GA4 'purchase' Conversion Event Verified</span>
          </div>
          <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2.5 py-1 rounded-full font-mono border border-emerald-500/30">
            Status: Fired & Valid
          </span>
        </div>

        <p className="text-xs text-slate-300">
          The primary e-commerce macro-conversion event <code className="text-blue-400 font-mono bg-slate-800 px-1 py-0.5 rounded">purchase</code> has been pushed to <code className="text-blue-400 font-mono bg-slate-800 px-1 py-0.5 rounded">window.dataLayer</code> with the following parameters:
        </p>

        <div className="bg-slate-950 rounded-2xl p-4 font-mono text-xs text-blue-300 overflow-x-auto border border-slate-800">
          <pre>{JSON.stringify({
            event: 'purchase',
            ecommerce: {
              transaction_id: order.orderId,
              value: order.total,
              tax: order.tax,
              shipping: order.shipping,
              currency: 'USD',
              coupon: order.couponCode,
              shipping_tier: order.customerInfo.shippingTier,
              payment_type: order.customerInfo.paymentType,
              items: order.items.map((i, idx) => ({
                item_id: i.product.id,
                item_name: i.product.name,
                price: i.product.price,
                quantity: i.quantity,
                item_brand: i.product.brand,
                item_category: i.product.category,
                index: idx + 1
              }))
            }
          }, null, 2)}</pre>
        </div>
      </div>

      {/* Receipt Breakdown Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Purchased Items */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Purchased Items</h3>

          <div className="space-y-3">
            {order.items.map((item, idx) => (
              <div key={idx} className="flex items-center justify-between text-xs py-1 border-b border-slate-50">
                <div className="flex items-center gap-3">
                  <img src={item.product.image} alt={item.product.name} className="w-10 h-10 object-cover rounded-lg border border-slate-100 bg-slate-50" />
                  <div>
                    <div className="font-bold text-slate-900 line-clamp-1">{item.product.name}</div>
                    <div className="text-slate-400">Qty: {item.quantity} • ${item.product.price.toFixed(2)}</div>
                  </div>
                </div>
                <div className="font-bold text-slate-900">${(item.product.price * item.quantity).toFixed(2)}</div>
              </div>
            ))}
          </div>

          <div className="space-y-1.5 text-xs text-slate-600 border-t border-slate-200 pt-3">
            <div className="flex justify-between"><span>Subtotal</span><span>${order.subtotal.toFixed(2)}</span></div>
            {order.discount > 0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-${order.discount.toFixed(2)}</span></div>}
            <div className="flex justify-between"><span>Shipping</span><span>${order.shipping.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Tax</span><span>${order.tax.toFixed(2)}</span></div>
            <div className="flex justify-between font-extrabold text-sm text-slate-900 border-t border-slate-100 pt-2">
              <span>Total Paid</span>
              <span className="text-blue-600">${order.total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Customer & Shipping Receipt */}
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-4 shadow-sm">
          <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">Customer & Delivery Details</h3>

          <div className="space-y-2 text-xs text-slate-600">
            <div><span className="font-semibold text-slate-800">Name:</span> {order.customerInfo.firstName} {order.customerInfo.lastName}</div>
            <div><span className="font-semibold text-slate-800">Email:</span> {order.customerInfo.email}</div>
            <div><span className="font-semibold text-slate-800">Phone:</span> {order.customerInfo.phone}</div>
            <div><span className="font-semibold text-slate-800">Shipping Address:</span> {order.customerInfo.address}, {order.customerInfo.city}, {order.customerInfo.state} {order.customerInfo.zipCode}, {order.customerInfo.country}</div>
            <div><span className="font-semibold text-slate-800">Shipping Tier:</span> {order.customerInfo.shippingTier}</div>
            <div><span className="font-semibold text-slate-800">Payment Type:</span> {order.customerInfo.paymentType}</div>
          </div>

          <div className="pt-4">
            <button
              onClick={() => onNavigate('shop')}
              className="w-full py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs rounded-xl shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Continue Shopping</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
