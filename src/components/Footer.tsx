import React, { useState } from 'react';
import { PageView } from '../types';
import { logTrackingEvent } from '../utils/tracking';
import { Mail, Check, Shield, Code2, ArrowRight } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: PageView) => void;
  onOpenGtmModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate, onOpenGtmModal }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;

    logTrackingEvent('subscribe_newsletter', {
      email: email.trim(),
      form_id: 'footer_newsletter_signup',
      value: 10.00
    });

    setSubscribed(true);
    setTimeout(() => {
      setEmail('');
      setSubscribed(false);
    }, 3000);
  };

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 mt-20">
      {/* Top Newsletter Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-b border-slate-800">
        <div className="bg-gradient-to-r from-blue-900/60 via-slate-800 to-indigo-950/60 rounded-3xl p-8 border border-slate-700/80 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-1 text-center md:text-left">
            <h3 className="text-xl font-black text-white">Subscribe to Tech Deals & Marketing Insights</h3>
            <p className="text-xs text-slate-300">
              Triggers <code className="font-mono text-blue-400 font-bold">subscribe_newsletter</code> event to test email lead funnel capture.
            </p>
          </div>

          <form onSubmit={handleSubscribe} className="flex gap-2 w-full md:w-auto">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter test email address..."
              className="px-4 py-3 bg-slate-950 border border-slate-700 rounded-xl text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-blue-500 w-full md:w-64"
              required
            />
            <button
              type="submit"
              className={`px-5 py-3 rounded-xl text-xs font-bold text-white transition-all shrink-0 flex items-center gap-1.5 cursor-pointer ${
                subscribed ? 'bg-emerald-600' : 'bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-600/30'
              }`}
            >
              {subscribed ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Subscribed!</span>
                </>
              ) : (
                <>
                  <span>Subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>
      </div>

      {/* Main Links Footer */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-blue-600 text-white font-black flex items-center justify-center text-sm shadow-md">
              M
            </div>
            <span className="text-base font-extrabold text-white tracking-tight">Marketing Store</span>
          </div>
          <p className="text-xs text-slate-400 leading-relaxed">
            Realistic eCommerce demo application built specifically for learning Google Analytics 4, Google Tag Manager, Google Ads conversion tracking, and Meta Pixel.
          </p>
          <div className="pt-1">
            <button
              onClick={onOpenGtmModal}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-blue-400 font-mono transition-colors cursor-pointer"
            >
              <Code2 className="w-3.5 h-3.5" />
              <span>GTM ID: GTM-PS82FTZ8</span>
            </button>
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">Quick Navigation</h4>
          <ul className="space-y-2 text-xs text-slate-400">
            <li><button onClick={() => onNavigate('home')} className="hover:text-white transition-colors cursor-pointer">Home Page</button></li>
            <li><button onClick={() => onNavigate('shop')} className="hover:text-white transition-colors cursor-pointer">All 24 Products Catalog</button></li>
            <li><button onClick={() => onNavigate('cart')} className="hover:text-white transition-colors cursor-pointer">Shopping Cart & Coupons</button></li>
            <li><button onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">About CRO Lab</button></li>
            <li><button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">Contact & Lead Form</button></li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">GA4 E-commerce Events</h4>
          <ul className="space-y-1.5 text-[11px] font-mono text-slate-400">
            <li>• view_item_list</li>
            <li>• select_item</li>
            <li>• view_item</li>
            <li>• add_to_cart</li>
            <li>• begin_checkout</li>
            <li>• purchase</li>
          </ul>
        </div>

        <div className="space-y-3">
          <h4 className="text-xs font-bold text-white uppercase tracking-wider">CRO & Pixel Tools</h4>
          <ul className="space-y-1.5 text-[11px] text-slate-400">
            <li>• DataLayer Inspector Console</li>
            <li>• Real-time Payload Validation</li>
            <li>• Google Ads Conversion Ping</li>
            <li>• Meta Pixel Standard Events</li>
            <li>• Test Promo Codes</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-slate-800 bg-slate-950 py-6 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>© 2026 Marketing Store. Demo environment for GA4, GTM, and Meta Pixel practice.</span>
          <span className="text-[11px] text-slate-600 font-mono">100% Client-side DataLayer Sandbox</span>
        </div>
      </div>
    </footer>
  );
};
