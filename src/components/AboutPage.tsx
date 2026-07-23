import React, { useEffect } from 'react';
import { PageView } from '../types';
import { logTrackingEvent } from '../utils/tracking';
import { ShieldCheck, BarChart3, Code, Zap, CheckCircle2, ArrowRight } from 'lucide-react';

interface AboutPageProps {
  onNavigate: (page: PageView) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  useEffect(() => {
    logTrackingEvent('page_view', {
      page_location: window.location.href,
      page_title: 'About Marketing Store - GA4 & GTM Lab'
    });
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto space-y-10 py-6 pb-20">
      {/* Hero Header */}
      <div className="bg-slate-900 text-white rounded-3xl p-8 md:p-12 space-y-4 shadow-xl border border-slate-800 relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider">
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Conversion Rate Optimization Lab</span>
        </div>

        <h1 className="text-3xl md:text-5xl font-black tracking-tight leading-tight">
          About Marketing Store
        </h1>

        <p className="text-slate-300 text-base max-w-2xl leading-relaxed">
          Marketing Store is a dedicated production-grade eCommerce environment designed specifically for digital marketers, web analytics engineers, and CRO specialists to practice Google Analytics 4, Google Tag Manager, Google Ads conversion tracking, and Meta Pixel implementation.
        </p>

        <div className="pt-2">
          <button
            onClick={() => onNavigate('shop')}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold rounded-xl shadow-lg shadow-blue-600/30 transition-all inline-flex items-center gap-2 cursor-pointer"
          >
            <span>Explore 24 Demo Products</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
            <BarChart3 className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">GA4 Enhanced Ecommerce</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Full compliance with Google Analytics 4 Enhanced Ecommerce standard schemas including items, currency, transaction_id, shipping_tier, and payment_type.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
            <Code className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Google Tag Manager</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Pre-configured with container script <code className="font-mono bg-slate-100 px-1 py-0.5 text-blue-600">GTM-PS82FTZ8</code>. Pushes real-time events to <code className="font-mono text-slate-700">window.dataLayer</code>.
          </p>
        </div>

        <div className="bg-white border border-slate-200 rounded-2xl p-6 space-y-3 shadow-sm">
          <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center font-bold">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <h3 className="text-base font-bold text-slate-900">Meta Pixel & Google Ads</h3>
          <p className="text-xs text-slate-600 leading-relaxed">
            Simulates <code className="font-mono text-slate-700">fbq('track', ...)</code> and <code className="font-mono text-slate-700">gtag('event', ...)</code> calls alongside standard dataLayer pushing.
          </p>
        </div>
      </div>

      {/* Supported Events Checklist */}
      <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 space-y-4 shadow-sm">
        <h3 className="text-lg font-bold text-slate-900">All 19 Supported Analytics Events</h3>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs text-slate-700">
          {[
            'page_view', 'view_item_list', 'select_item', 'view_item',
            'add_to_cart', 'remove_from_cart', 'view_cart', 'begin_checkout',
            'add_shipping_info', 'add_payment_info', 'purchase', 'search',
            'view_promotion', 'select_promotion', 'login', 'sign_up',
            'generate_lead', 'subscribe_newsletter', 'contact_form_submit'
          ].map((evt) => (
            <div key={evt} className="flex items-center gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
              <code className="font-mono text-slate-800 font-bold">{evt}</code>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
