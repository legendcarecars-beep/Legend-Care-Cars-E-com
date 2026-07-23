import React from 'react';
import { TrackedEvent, GA4EventType } from '../types';
import { Check, ArrowRight } from 'lucide-react';

interface FunnelProgressProps {
  events: TrackedEvent[];
}

const FUNNEL_STAGES: { type: GA4EventType; label: string; short: string }[] = [
  { type: 'view_item_list', label: 'Catalog Impression', short: 'List' },
  { type: 'select_item', label: 'Select Product', short: 'Select' },
  { type: 'view_item', label: 'View Detail', short: 'View' },
  { type: 'add_to_cart', label: 'Add to Cart', short: 'Cart' },
  { type: 'view_cart', label: 'View Cart Drawer', short: 'Drawer' },
  { type: 'begin_checkout', label: 'Begin Checkout', short: 'Checkout' },
  { type: 'add_shipping_info', label: 'Shipping Info', short: 'Shipping' },
  { type: 'add_payment_info', label: 'Payment Info', short: 'Payment' },
  { type: 'purchase', label: 'Purchase Success', short: 'Purchase' }
];

export const FunnelProgress: React.FC<FunnelProgressProps> = ({ events }) => {
  const completedEvents = new Set(events.map(e => e.eventName));

  const completedCount = FUNNEL_STAGES.filter(s => completedEvents.has(s.type)).length;
  const progressPercent = Math.round((completedCount / FUNNEL_STAGES.length) * 100);

  return (
    <div className="bg-slate-900/90 border-b border-slate-800 px-4 py-3 text-slate-200">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-3">
        
        {/* Title & Completion Bar */}
        <div className="flex items-center space-x-3 w-full md:w-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
            GA4 Funnel Milestones:
          </div>
          <div className="flex items-center space-x-2">
            <span className="font-mono text-xs font-bold text-indigo-400">
              {completedCount} / {FUNNEL_STAGES.length} ({progressPercent}%)
            </span>
            <div className="w-24 bg-slate-800 rounded-full h-2 overflow-hidden border border-slate-700">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-full transition-all duration-500"
                style={{ width: `${progressPercent}%` }}
              ></div>
            </div>
          </div>
        </div>

        {/* Steps Flow */}
        <div className="w-full md:w-auto overflow-x-auto scrollbar-none py-1">
          <div className="flex items-center space-x-1 min-w-max">
            {FUNNEL_STAGES.map((stage, idx) => {
              const isDone = completedEvents.has(stage.type);

              return (
                <React.Fragment key={stage.type}>
                  <div
                    title={`${stage.label} (${isDone ? 'Captured' : 'Pending'})`}
                    className={`flex items-center space-x-1 px-2.5 py-1 rounded-lg text-xs font-medium transition-all ${
                      isDone
                        ? 'bg-emerald-950/80 border border-emerald-700/60 text-emerald-300 shadow-sm'
                        : 'bg-slate-950 border border-slate-800 text-slate-500'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full flex items-center justify-center text-[9px] font-bold ${
                      isDone ? 'bg-emerald-500 text-slate-950' : 'bg-slate-800 text-slate-400'
                    }`}>
                      {isDone ? <Check className="w-2.5 h-2.5 stroke-[3]" /> : idx + 1}
                    </span>
                    <span className="text-[11px] font-mono">{stage.short}</span>
                  </div>

                  {idx < FUNNEL_STAGES.length - 1 && (
                    <ArrowRight className="w-3 h-3 text-slate-700 shrink-0" />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </div>

      </div>
    </div>
  );
};
