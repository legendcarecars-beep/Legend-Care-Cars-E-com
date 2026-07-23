import React from 'react';
import { ShoppingBag, Activity, Tag, Settings, Sparkles, Search } from 'lucide-react';
import { CartItem } from '../types';

interface NavbarProps {
  cartItems: CartItem[];
  onOpenCart: () => void;
  onOpenConsole: () => void;
  onOpenGtmConfig: () => void;
  isConsoleOpen: boolean;
  eventCount: number;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  onOpenCart,
  onOpenConsole,
  onOpenGtmConfig,
  isConsoleOpen,
  eventCount,
  searchQuery,
  setSearchQuery
}) => {
  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  return (
    <header className="sticky top-0 z-30 bg-slate-900/95 backdrop-blur border-b border-slate-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo & Tag */}
          <div className="flex items-center space-x-3">
            <div className="bg-gradient-to-tr from-indigo-600 to-purple-600 p-2 rounded-xl shadow-md text-white">
              <Tag className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-lg tracking-tight bg-gradient-to-r from-white via-slate-200 to-indigo-200 bg-clip-text text-transparent">
                  TrackCraft
                </span>
                <span className="bg-indigo-500/20 text-indigo-300 text-xs px-2 py-0.5 rounded-full border border-indigo-500/30 font-medium">
                  GA4 Lab
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-normal">Interactive Ecommerce Tracking Sandbox</p>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex items-center flex-1 max-w-sm relative">
            <Search className="w-4 h-4 absolute left-3 text-slate-400" />
            <input
              type="text"
              placeholder="Search 3 featured products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-800/80 border border-slate-700/80 rounded-lg pl-9 pr-4 py-1.5 text-sm text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
            />
          </div>

          {/* Actions */}
          <div className="flex items-center space-x-2 sm:space-x-3">
            
            {/* Live Analytics Inspector Toggle */}
            <button
              onClick={onOpenConsole}
              id="btn-open-tracking-console"
              className={`relative flex items-center space-x-2 px-3 py-1.5 rounded-lg border text-xs sm:text-sm font-medium transition-all ${
                isConsoleOpen
                  ? 'bg-indigo-600 border-indigo-500 text-white shadow-indigo-500/20 shadow-lg'
                  : 'bg-slate-800 border-slate-700 text-slate-200 hover:bg-slate-700/80 hover:text-white'
              }`}
            >
              <Activity className={`w-4 h-4 ${eventCount > 0 ? 'text-emerald-400 animate-pulse' : 'text-indigo-400'}`} />
              <span className="hidden sm:inline">DataLayer Console</span>
              {eventCount > 0 && (
                <span className="bg-emerald-500/20 text-emerald-300 text-xs px-1.5 py-0.2 rounded-full border border-emerald-500/30 font-mono font-bold">
                  {eventCount}
                </span>
              )}
            </button>

            {/* GTM Setup Modal */}
            <button
              onClick={onOpenGtmConfig}
              title="GTM / GA4 Snippet Settings"
              className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors border border-transparent hover:border-slate-700"
            >
              <Settings className="w-4 h-4" />
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              id="btn-open-cart"
              className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-3.5 py-1.5 rounded-lg font-medium text-xs sm:text-sm transition-all shadow-md hover:shadow-indigo-500/25 active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalCartCount > 0 && (
                <span className="bg-white text-indigo-900 font-bold text-xs px-2 py-0.5 rounded-full ml-1 font-mono">
                  {totalCartCount} (${totalCartPrice.toFixed(0)})
                </span>
              )}
            </button>

          </div>
        </div>
      </div>
    </header>
  );
};
