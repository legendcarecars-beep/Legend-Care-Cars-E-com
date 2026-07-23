import React, { useEffect } from 'react';
import { Promotion, PageView } from '../types';
import { PROMOTIONS } from '../data/promotions';
import { logEcommerceEvent } from '../utils/tracking';
import { ArrowRight, Sparkles, Tag, ShieldCheck, Truck, RefreshCw } from 'lucide-react';

interface HeroBannerProps {
  onSelectPromotion?: (promo: Promotion, category?: string) => void;
  onNavigate: (page: PageView, category?: string) => void;
}

export const HeroBanner: React.FC<HeroBannerProps> = ({ onSelectPromotion, onNavigate }) => {
  const primaryPromo = PROMOTIONS[0];

  // Trigger view_promotion on render
  useEffect(() => {
    logEcommerceEvent('view_promotion', {
      promotion_id: primaryPromo.promotion_id,
      promotion_name: primaryPromo.promotion_name,
      creative_name: primaryPromo.creative_name,
      creative_slot: primaryPromo.creative_slot,
      items: [
        { item_id: 'promo_hero', item_name: primaryPromo.promotion_name, price: 0 }
      ]
    });
  }, [primaryPromo]);

  const handleBannerClick = () => {
    logEcommerceEvent('select_promotion', {
      promotion_id: primaryPromo.promotion_id,
      promotion_name: primaryPromo.promotion_name,
      creative_name: primaryPromo.creative_name,
      creative_slot: primaryPromo.creative_slot,
      items: [
        { item_id: 'promo_hero', item_name: primaryPromo.promotion_name, price: 0 }
      ]
    });
    if (onSelectPromotion) {
      onSelectPromotion(primaryPromo, primaryPromo.targetCategory);
    } else {
      onNavigate('shop', primaryPromo.targetCategory);
    }
  };

  return (
    <div className="w-full bg-slate-900 text-white overflow-hidden rounded-2xl shadow-xl relative my-6">
      <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/90 to-blue-950/40 z-10" />
      <img
        src={primaryPromo.image}
        alt={primaryPromo.promotion_name}
        className="absolute inset-0 w-full h-full object-cover opacity-35 filter brightness-90"
      />

      <div className="relative z-20 max-w-7xl mx-auto px-6 py-12 md:py-20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl space-y-5">
          {primaryPromo.badge && (
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              {primaryPromo.badge}
            </div>
          )}

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-white leading-tight">
            {primaryPromo.title}
          </h1>

          <p className="text-slate-300 text-base md:text-lg leading-relaxed">
            {primaryPromo.subtitle}
          </p>

          <div className="pt-2 flex flex-wrap items-center gap-4">
            <button
              onClick={handleBannerClick}
              className="px-6 py-3.5 bg-blue-600 hover:bg-blue-500 text-white font-semibold text-sm rounded-xl shadow-lg shadow-blue-600/30 transition-all flex items-center gap-2 group cursor-pointer"
            >
              <span>{primaryPromo.ctaText}</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className="px-6 py-3.5 bg-slate-800/80 hover:bg-slate-700/80 text-slate-200 border border-slate-700 font-semibold text-sm rounded-xl transition-all cursor-pointer"
            >
              Browse All Products
            </button>
          </div>
        </div>

        {/* Floating Feature Highlights */}
        <div className="w-full md:w-80 grid grid-cols-1 gap-3 bg-slate-900/80 backdrop-blur-md p-5 rounded-2xl border border-slate-800 text-xs text-slate-300">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20">
              <Truck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">Free Express Shipping</div>
              <div className="text-slate-400">On all orders over $99</div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
            <div className="p-2.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">GA4 & GTM Lab Ready</div>
              <div className="text-slate-400">100% test telemetry events</div>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2 border-t border-slate-800">
            <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 border border-purple-500/20">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <div className="font-semibold text-white text-sm">Test Coupons Active</div>
              <div className="text-slate-400">Use "SAVE10" or "WELCOME20"</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
