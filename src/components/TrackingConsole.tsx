import React, { useState } from 'react';
import { TrackedEvent, GA4EventType } from '../types';
import { logEcommerceEvent, clearEventHistory } from '../utils/tracking';
import { PRODUCTS } from '../data/products';
import {
  Activity,
  X,
  Trash2,
  Copy,
  Check,
  ChevronDown,
  ChevronUp,
  Info,
  Code,
  BookOpen,
  Send,
  Sparkles,
  Maximize2,
  Minimize2,
  Filter,
  Layers,
  CheckCircle2,
  AlertTriangle,
  FileCode,
  PieChart
} from 'lucide-react';

interface TrackingConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  events: TrackedEvent[];
  onClearLogs: () => void;
}

export const TrackingConsole: React.FC<TrackingConsoleProps> = ({
  isOpen,
  onClose,
  events,
  onClearLogs
}) => {
  if (!isOpen) return null;

  const [activeTab, setActiveTab] = useState<'stream' | 'cheatsheet' | 'simulator' | 'analytics'>('stream');
  const [filterType, setFilterType] = useState<string>('ALL');
  const [expandedEventId, setExpandedEventId] = useState<string | null>(events[0]?.id || null);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isMaximized, setIsMaximized] = useState<boolean>(false);

  // Simulator state
  const [simEvent, setSimEvent] = useState<GA4EventType>('add_to_cart');
  const [simProductIndex, setSimProductIndex] = useState<number>(0);

  const filteredEvents = events.filter(evt => {
    if (filterType === 'ALL') return true;
    return evt.eventName === filterType;
  });

  const handleCopyCode = (id: string, code: string) => {
    navigator.clipboard.writeText(code);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleTriggerSimulatedEvent = () => {
    const prod = PRODUCTS[simProductIndex] || PRODUCTS[0];
    const defaultVariant = prod.variants.options[0]?.value || '';

    if (simEvent === 'view_item_list') {
      logEcommerceEvent('view_item_list', {
        currency: 'USD',
        value: 637.00,
        item_list_id: 'featured_products',
        item_list_name: 'Featured Tech Collection',
        items: PRODUCTS.map((p, i) => ({
          item_id: p.id,
          item_name: p.name,
          price: p.price,
          item_brand: p.brand,
          item_category: p.category,
          index: i + 1
        }))
      });
    } else if (simEvent === 'add_to_cart') {
      logEcommerceEvent('add_to_cart', {
        currency: 'USD',
        value: prod.price,
        items: [
          {
            item_id: prod.id,
            item_name: prod.name,
            price: prod.price,
            quantity: 1,
            item_brand: prod.brand,
            item_category: prod.category,
            item_variant: defaultVariant
          }
        ]
      });
    } else if (simEvent === 'purchase') {
      logEcommerceEvent('purchase', {
        transaction_id: `SIM_${Date.now().toString().slice(-6)}`,
        currency: 'USD',
        value: prod.price + 10,
        tax: 8.00,
        shipping: 2.00,
        items: [
          {
            item_id: prod.id,
            item_name: prod.name,
            price: prod.price,
            quantity: 1,
            item_brand: prod.brand,
            item_category: prod.category
          }
        ]
      });
    } else {
      logEcommerceEvent(simEvent, {
        currency: 'USD',
        value: prod.price,
        items: [
          {
            item_id: prod.id,
            item_name: prod.name,
            price: prod.price,
            quantity: 1,
            item_brand: prod.brand,
            item_category: prod.category
          }
        ]
      });
    }
  };

  // Event color badge lookup
  const getEventBadgeClass = (eventName: string) => {
    switch (eventName) {
      case 'purchase':
        return 'bg-purple-500/20 text-purple-300 border-purple-500/40';
      case 'add_to_cart':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'begin_checkout':
      case 'add_shipping_info':
      case 'add_payment_info':
        return 'bg-amber-500/20 text-amber-300 border-amber-500/40';
      case 'remove_from_cart':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/40';
      default:
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
    }
  };

  return (
    <div
      className={`fixed z-50 transition-all duration-300 bg-slate-900 border-t border-slate-800 shadow-2xl flex flex-col text-slate-100 ${
        isMaximized
          ? 'inset-0'
          : 'bottom-0 left-0 right-0 h-[520px] max-h-[85vh]'
      }`}
    >
      
      {/* Console Top Navigation */}
      <div className="bg-slate-950 px-4 py-3 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3 shrink-0">
        
        <div className="flex items-center space-x-3">
          <div className="flex items-center space-x-2">
            <Activity className="w-5 h-5 text-emerald-400 animate-pulse" />
            <span className="font-bold text-sm tracking-tight text-white">
              GA4 DataLayer Event Inspector
            </span>
            <span className="bg-emerald-950 text-emerald-300 font-mono text-xs px-2 py-0.5 rounded border border-emerald-800">
              {events.length} Events Logged
            </span>
          </div>

          {/* Navigation Tabs */}
          <div className="flex items-center bg-slate-900 p-1 rounded-xl border border-slate-800 text-xs font-medium">
            <button
              onClick={() => setActiveTab('stream')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'stream'
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Live Stream</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'analytics'
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <PieChart className="w-3.5 h-3.5" />
              <span>Analytics & Metrics</span>
            </button>

            <button
              onClick={() => setActiveTab('cheatsheet')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'cheatsheet'
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>GA4 Reference</span>
            </button>

            <button
              onClick={() => setActiveTab('simulator')}
              className={`px-3 py-1 rounded-lg transition-all flex items-center gap-1.5 ${
                activeTab === 'simulator'
                  ? 'bg-indigo-600 text-white font-bold shadow'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Send className="w-3.5 h-3.5 text-amber-400" />
              <span>Event Simulator</span>
            </button>
          </div>
        </div>

        {/* Console Controls */}
        <div className="flex items-center space-x-2">
          
          {/* Filter dropdown */}
          {activeTab === 'stream' && (
            <div className="flex items-center space-x-1 bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-xs">
              <Filter className="w-3.5 h-3.5 text-slate-400" />
              <select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                className="bg-transparent text-slate-300 focus:outline-none cursor-pointer"
              >
                <option value="ALL">All Event Types</option>
                <option value="view_item_list">view_item_list</option>
                <option value="select_item">select_item</option>
                <option value="view_item">view_item</option>
                <option value="add_to_cart">add_to_cart</option>
                <option value="remove_from_cart">remove_from_cart</option>
                <option value="view_cart">view_cart</option>
                <option value="begin_checkout">begin_checkout</option>
                <option value="add_shipping_info">add_shipping_info</option>
                <option value="add_payment_info">add_payment_info</option>
                <option value="purchase">purchase</option>
              </select>
            </div>
          )}

          {/* Clear Logs */}
          <button
            onClick={onClearLogs}
            title="Clear Event Stream"
            className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-rose-400 rounded-lg border border-slate-800 transition-colors"
          >
            <Trash2 className="w-4 h-4" />
          </button>

          {/* Maximize Toggle */}
          <button
            onClick={() => setIsMaximized(!isMaximized)}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg border border-slate-800 transition-colors"
          >
            {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>

          {/* Close Console */}
          <button
            onClick={onClose}
            className="p-1.5 bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg border border-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>

        </div>

      </div>

      {/* Main Console Content */}
      <div className="flex-1 overflow-y-auto p-4 bg-slate-950/60">
        
        {/* TAB 1: Live Event Stream */}
        {activeTab === 'stream' && (
          <div className="space-y-3 max-w-6xl mx-auto">
            {filteredEvents.length === 0 ? (
              <div className="text-center py-12 text-slate-500 space-y-2">
                <Code className="w-10 h-10 mx-auto text-slate-600" />
                <p className="text-sm font-semibold">No DataLayer Events Recorded Yet</p>
                <p className="text-xs text-slate-400">
                  Interact with the store (click products, add items to cart, or open checkout) to capture live GA4 events.
                </p>
              </div>
            ) : (
              filteredEvents.map((evt) => {
                const isExpanded = expandedEventId === evt.id;
                const badgeClass = getEventBadgeClass(evt.eventName);
                const codeString = `window.dataLayer.push(${JSON.stringify(evt.dataLayerPayload, null, 2)});`;

                return (
                  <div
                    key={evt.id}
                    className={`bg-slate-900 border rounded-xl overflow-hidden transition-all duration-200 ${
                      isExpanded ? 'border-indigo-500/80 shadow-xl' : 'border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    {/* Event Row Header */}
                    <div
                      onClick={() => setExpandedEventId(isExpanded ? null : evt.id)}
                      className="p-3 bg-slate-900/90 cursor-pointer flex items-center justify-between gap-3 hover:bg-slate-800/60 transition-colors"
                    >
                      <div className="flex items-center space-x-3 min-w-0">
                        <span className={`text-xs font-mono font-bold px-2.5 py-1 rounded-md border ${badgeClass}`}>
                          {evt.eventName}
                        </span>

                        <span className="text-xs font-mono text-slate-400">{evt.timestamp}</span>

                        <span className="text-xs text-slate-300 font-medium truncate hidden sm:inline">
                          {evt.explanation}
                        </span>
                      </div>

                      <div className="flex items-center space-x-2 shrink-0">
                        {evt.isValid ? (
                          <span className="bg-emerald-950 text-emerald-400 text-[10px] px-2 py-0.5 rounded border border-emerald-800 font-bold flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> Valid Schema
                          </span>
                        ) : (
                          <span className="bg-amber-950 text-amber-400 text-[10px] px-2 py-0.5 rounded border border-amber-800 font-bold flex items-center gap-1">
                            <AlertTriangle className="w-3 h-3" /> Check Params
                          </span>
                        )}

                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 text-slate-400" />
                        ) : (
                          <ChevronDown className="w-4 h-4 text-slate-400" />
                        )}
                      </div>
                    </div>

                    {/* Expanded Inspector Panel */}
                    {isExpanded && (
                      <div className="p-4 border-t border-slate-800/80 bg-slate-950 space-y-4">
                        
                        {/* Explanation Box */}
                        <div className="bg-indigo-950/40 p-3 rounded-lg border border-indigo-900/60 text-xs text-indigo-200 flex items-start gap-2">
                          <Info className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                          <div>
                            <span className="font-bold text-white">Why track this? </span>
                            <span>{evt.explanation}</span>
                          </div>
                        </div>

                        {/* Schema Parameter Checklist */}
                        <div>
                          <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
                            GA4 Standard Schema Validation
                          </h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                            {evt.requiredFields.map((field, idx) => (
                              <div
                                key={idx}
                                className={`p-2 rounded-lg border flex items-center justify-between ${
                                  field.present
                                    ? 'bg-slate-900 border-emerald-900/50 text-slate-200'
                                    : 'bg-rose-950/40 border-rose-900/50 text-rose-300'
                                }`}
                              >
                                <div>
                                  <div className="font-mono font-semibold">{field.field}</div>
                                  <div className="text-[10px] text-slate-400">{field.description}</div>
                                </div>
                                {field.present ? (
                                  <Check className="w-4 h-4 text-emerald-400 shrink-0 ml-2" />
                                ) : (
                                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 ml-2" />
                                )}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Code Snippets */}
                        <div>
                          <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-1.5">
                            <span>dataLayer.push() Snippet</span>
                            <button
                              onClick={() => handleCopyCode(evt.id, codeString)}
                              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] px-2 py-1 rounded flex items-center gap-1 border border-slate-700"
                            >
                              {copiedId === evt.id ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                              <span>{copiedId === evt.id ? 'Copied' : 'Copy JS Snippet'}</span>
                            </button>
                          </div>
                          <pre className="text-[11px] font-mono text-emerald-400 bg-slate-900 p-3 rounded-xl border border-slate-800 overflow-x-auto max-h-48 scrollbar-thin">
                            {codeString}
                          </pre>
                        </div>

                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        )}

        {/* TAB 2: Analytics & Metrics Simulation */}
        {activeTab === 'analytics' && (
          <div className="max-w-5xl mx-auto space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
              
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400">Total Captured Revenue</div>
                <div className="text-2xl font-bold text-emerald-400 mt-1 font-mono">
                  ${events.filter(e => e.eventName === 'purchase').reduce((acc, e) => acc + (e.dataLayerPayload.ecommerce.value || 0), 0).toFixed(2)}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">From GA4 purchase events</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400">Total Completed Purchases</div>
                <div className="text-2xl font-bold text-purple-400 mt-1 font-mono">
                  {events.filter(e => e.eventName === 'purchase').length}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Successful transactions</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400">Add to Cart Micro-Conversions</div>
                <div className="text-2xl font-bold text-indigo-400 mt-1 font-mono">
                  {events.filter(e => e.eventName === 'add_to_cart').length}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Products added to cart</div>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800">
                <div className="text-xs text-slate-400">Cart-to-Purchase Conversion</div>
                <div className="text-2xl font-bold text-amber-400 mt-1 font-mono">
                  {events.filter(e => e.eventName === 'add_to_cart').length > 0
                    ? ((events.filter(e => e.eventName === 'purchase').length / events.filter(e => e.eventName === 'add_to_cart').length) * 100).toFixed(0) + '%'
                    : '0%'}
                </div>
                <div className="text-[10px] text-slate-500 mt-1">Conversion efficiency</div>
              </div>

            </div>

            {/* Event Distribution */}
            <div className="bg-slate-900 p-5 rounded-xl border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white">Event Telemetry Breakdown</h3>
              <div className="space-y-2">
                {[
                  'view_item_list',
                  'select_item',
                  'view_item',
                  'add_to_cart',
                  'view_cart',
                  'begin_checkout',
                  'add_shipping_info',
                  'add_payment_info',
                  'purchase'
                ].map((etype) => {
                  const count = events.filter(e => e.eventName === etype).length;
                  const pct = events.length > 0 ? (count / events.length) * 100 : 0;

                  return (
                    <div key={etype} className="flex items-center justify-between text-xs gap-3">
                      <span className="font-mono text-slate-300 w-36">{etype}</span>
                      <div className="flex-1 bg-slate-950 rounded-full h-2 overflow-hidden border border-slate-800">
                        <div
                          className="bg-indigo-500 h-full transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        ></div>
                      </div>
                      <span className="font-mono text-slate-400 w-12 text-right">{count}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: Reference Cheat Sheet */}
        {activeTab === 'cheatsheet' && (
          <div className="max-w-5xl mx-auto space-y-4 text-xs">
            <div className="bg-indigo-950/40 p-4 rounded-xl border border-indigo-900/60 text-indigo-200">
              <h3 className="font-bold text-white text-sm mb-1">Official GA4 Ecommerce Telemetry Specification</h3>
              <p className="text-slate-300 text-xs">
                Google Analytics 4 expects specific data keys inside the <code className="font-mono text-indigo-300">ecommerce</code> object.
                Always call <code className="font-mono text-indigo-300">dataLayer.push({`{`} ecommerce: null {`}`})</code> before pushing new events to prevent parameter pollution.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-indigo-300 text-sm">1. Item Object Schema</h4>
                <p className="text-slate-400 text-[11px]">Each item in the <code className="font-mono text-slate-200">items</code> array should contain:</p>
                <ul className="list-disc list-inside space-y-1 text-slate-300 font-mono text-[11px]">
                  <li><strong className="text-white">item_id:</strong> Unique SKU or product ID</li>
                  <li><strong className="text-white">item_name:</strong> Human readable product title</li>
                  <li><strong className="text-white">price:</strong> Numeric float (e.g. 299.00)</li>
                  <li><strong className="text-white">quantity:</strong> Integer count (e.g. 1)</li>
                  <li><strong className="text-white">item_brand:</strong> Brand or manufacturer name</li>
                  <li><strong className="text-white">item_category:</strong> Primary category</li>
                  <li><strong className="text-white">item_variant:</strong> Color, switch type, size</li>
                </ul>
              </div>

              <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-2">
                <h4 className="font-bold text-indigo-300 text-sm">2. Common Pitfalls to Avoid</h4>
                <ul className="list-disc list-inside space-y-1.5 text-slate-300 text-[11px]">
                  <li><strong>Price as string:</strong> Passing <code className="text-rose-400 font-mono">"299.00"</code> instead of number <code className="text-emerald-400 font-mono">299.00</code>.</li>
                  <li><strong>Missing transaction_id:</strong> GA4 purchase requires a unique ID for deduplication.</li>
                  <li><strong>Data Layer Pollution:</strong> Not clearing previous ecommerce object with <code className="font-mono text-indigo-300">ecommerce: null</code> before a push.</li>
                  <li><strong>Mismatching currency:</strong> Passing USD in value but missing ISO currency field.</li>
                </ul>
              </div>

            </div>
          </div>
        )}

        {/* TAB 4: Event Simulator */}
        {activeTab === 'simulator' && (
          <div className="max-w-2xl mx-auto bg-slate-900 p-6 rounded-2xl border border-slate-800 space-y-5">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Send className="w-4 h-4 text-amber-400" />
                <span>Simulate Custom DataLayer Event</span>
              </h3>
              <p className="text-xs text-slate-400 mt-1">
                Trigger mock GA4 events manually to test custom GTM triggers, Tag Assistant, or console listeners.
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Select Event Type</label>
                <select
                  value={simEvent}
                  onChange={(e) => setSimEvent(e.target.value as GA4EventType)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs font-mono text-indigo-300 focus:outline-none focus:border-indigo-500"
                >
                  <option value="view_item_list">view_item_list</option>
                  <option value="select_item">select_item</option>
                  <option value="view_item">view_item</option>
                  <option value="add_to_cart">add_to_cart</option>
                  <option value="remove_from_cart">remove_from_cart</option>
                  <option value="view_cart">view_cart</option>
                  <option value="begin_checkout">begin_checkout</option>
                  <option value="purchase">purchase</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-300 mb-1">Target Product</label>
                <select
                  value={simProductIndex}
                  onChange={(e) => setSimProductIndex(Number(e.target.value))}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-indigo-500"
                >
                  {PRODUCTS.map((p, idx) => (
                    <option key={p.id} value={idx}>
                      {p.name} (${p.price})
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleTriggerSimulatedEvent}
                id="btn-trigger-simulated-event"
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold py-3 rounded-xl shadow-lg shadow-indigo-600/20 flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Fire {simEvent} Event Now</span>
              </button>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
