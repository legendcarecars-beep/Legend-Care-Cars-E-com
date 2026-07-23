import React, { useState } from 'react';
import { ShoppingBag, Activity, Settings, User, Menu, X, Tag, Code, ChevronDown } from 'lucide-react';
import { CartItem, PageView } from '../types';
import { CATEGORIES } from '../data/products';

interface NavbarProps {
  cartItems: CartItem[];
  currentPage: PageView;
  onNavigate: (page: PageView, category?: string) => void;
  onOpenCart: () => void;
  onOpenConsole: () => void;
  onOpenGtmConfig: () => void;
  onOpenAuth: () => void;
  isConsoleOpen: boolean;
  eventCount: number;
  user?: { name: string; email: string } | null;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartItems,
  currentPage,
  onNavigate,
  onOpenCart,
  onOpenConsole,
  onOpenGtmConfig,
  onOpenAuth,
  isConsoleOpen,
  eventCount,
  user
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [catDropdownOpen, setCatDropdownOpen] = useState(false);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const totalCartPrice = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);

  const handleCategorySelect = (category: string) => {
    setCatDropdownOpen(false);
    setMobileMenuOpen(false);
    onNavigate('shop', category);
  };

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 text-slate-900 shadow-sm">
      {/* Top Banner Tag */}
      <div className="bg-slate-900 text-white text-[11px] py-1.5 px-4 font-medium flex items-center justify-between">
        <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="bg-blue-600 text-white font-extrabold text-[10px] px-2 py-0.5 rounded uppercase tracking-wider">
              CRO LAB
            </span>
            <span>Digital Marketing & GA4 Conversion Tracking Practice Store</span>
          </div>

          <div className="hidden sm:flex items-center gap-4 text-slate-300 font-mono">
            <button onClick={onOpenGtmConfig} className="hover:text-blue-400 transition-colors cursor-pointer">
              GTM ID: <strong className="text-white">GTM-PS82FTZ8</strong>
            </button>
            <span>•</span>
            <span>GA4 / Meta Pixel Active</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-4">
          
          {/* Brand Logo */}
          <div
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 cursor-pointer group shrink-0"
          >
            <div className="w-10 h-10 rounded-2xl bg-blue-600 text-white font-black flex items-center justify-center text-lg shadow-md shadow-blue-600/20 group-hover:bg-slate-900 transition-colors">
              M
            </div>
            <div>
              <div className="font-black text-lg tracking-tight text-slate-900 group-hover:text-blue-600 transition-colors leading-none">
                Marketing Store
              </div>
              <p className="text-[10px] font-bold text-slate-500 tracking-wider uppercase mt-0.5">
                Ecommerce Lab
              </p>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-6 text-xs font-bold text-slate-700">
            <button
              onClick={() => onNavigate('home')}
              className={`hover:text-blue-600 transition-colors cursor-pointer ${
                currentPage === 'home' ? 'text-blue-600 font-extrabold' : ''
              }`}
            >
              Home
            </button>

            <button
              onClick={() => onNavigate('shop')}
              className={`hover:text-blue-600 transition-colors cursor-pointer ${
                currentPage === 'shop' ? 'text-blue-600 font-extrabold' : ''
              }`}
            >
              Shop Catalog (24)
            </button>

            {/* Categories Dropdown */}
            <div className="relative">
              <button
                onClick={() => setCatDropdownOpen(!catDropdownOpen)}
                className="flex items-center gap-1 hover:text-blue-600 transition-colors cursor-pointer py-2"
              >
                <span>Categories</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {catDropdownOpen && (
                <div className="absolute top-full left-0 w-56 bg-white border border-slate-200 rounded-2xl shadow-xl py-2 z-50 text-xs">
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat}
                      onClick={() => handleCategorySelect(cat)}
                      className="w-full text-left px-4 py-2 hover:bg-slate-50 hover:text-blue-600 text-slate-700 font-medium transition-colors cursor-pointer"
                    >
                      {cat}
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => onNavigate('about')}
              className={`hover:text-blue-600 transition-colors cursor-pointer ${
                currentPage === 'about' ? 'text-blue-600 font-extrabold' : ''
              }`}
            >
              About
            </button>

            <button
              onClick={() => onNavigate('contact')}
              className={`hover:text-blue-600 transition-colors cursor-pointer ${
                currentPage === 'contact' ? 'text-blue-600 font-extrabold' : ''
              }`}
            >
              Contact
            </button>
          </nav>

          {/* Action Buttons Right */}
          <div className="flex items-center gap-2 sm:gap-3">
            
            {/* Account / User Login */}
            <button
              onClick={onOpenAuth}
              className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <User className="w-4 h-4 text-blue-600" />
              <span className="max-w-24 truncate">{user ? user.name : 'Account / Login'}</span>
            </button>

            {/* DataLayer Console Toggle */}
            <button
              onClick={onOpenConsole}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                isConsoleOpen
                  ? 'bg-slate-900 border-slate-900 text-white shadow-md'
                  : 'bg-slate-50 border-slate-200 text-slate-800 hover:bg-slate-100'
              }`}
            >
              <Activity className={`w-4 h-4 ${eventCount > 0 ? 'text-emerald-500 animate-pulse' : 'text-blue-600'}`} />
              <span className="hidden lg:inline">DataLayer</span>
              <span className="bg-blue-600 text-white text-[10px] px-1.5 py-0.2 rounded-full font-mono">
                {eventCount}
              </span>
            </button>

            {/* Cart Button */}
            <button
              onClick={onOpenCart}
              className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-3.5 py-2 rounded-xl font-bold text-xs shadow-md shadow-blue-600/20 transition-all cursor-pointer active:scale-95"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Cart</span>
              {totalCartCount > 0 && (
                <span className="bg-white text-blue-900 font-black text-xs px-2 py-0.5 rounded-full font-mono ml-0.5">
                  {totalCartCount}
                </span>
              )}
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-xl transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-t border-slate-200 px-4 py-4 space-y-3 text-xs font-bold text-slate-800">
          <button
            onClick={() => { setMobileMenuOpen(false); onNavigate('home'); }}
            className="block w-full text-left py-2 hover:text-blue-600"
          >
            Home
          </button>
          <button
            onClick={() => { setMobileMenuOpen(false); onNavigate('shop'); }}
            className="block w-full text-left py-2 hover:text-blue-600"
          >
            Shop Catalog (24 Products)
          </button>
          <div className="pt-2 border-t border-slate-100">
            <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold mb-2">Categories</div>
            <div className="grid grid-cols-2 gap-2 text-[11px] font-semibold text-slate-600">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => handleCategorySelect(cat)}
                  className="text-left py-1 hover:text-blue-600"
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
          <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('about'); }}
              className="py-2 hover:text-blue-600"
            >
              About CRO Lab
            </button>
            <button
              onClick={() => { setMobileMenuOpen(false); onNavigate('contact'); }}
              className="py-2 hover:text-blue-600"
            >
              Contact Us
            </button>
          </div>
          <button
            onClick={() => { setMobileMenuOpen(false); onOpenAuth(); }}
            className="w-full py-2.5 bg-slate-900 text-white rounded-xl text-center font-bold"
          >
            {user ? user.name : 'Account Login / Sign Up'}
          </button>
        </div>
      )}
    </header>
  );
};
