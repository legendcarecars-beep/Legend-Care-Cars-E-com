import React, { useState, useMemo, useEffect } from 'react';
import { Product, PageView } from '../types';
import { PRODUCTS, CATEGORIES, BRANDS } from '../data/products';
import { ProductCard } from './ProductCard';
import { logEcommerceEvent, logTrackingEvent } from '../utils/tracking';
import { Search, Filter, SlidersHorizontal, ArrowUpDown, RefreshCcw, Layers } from 'lucide-react';

interface ProductGridProps {
  products?: Product[];
  selectedCategory?: string;
  initialCategory?: string;
  onSelectCategory?: (cat: string) => void;
  onSelectProduct: (product: Product, index: number) => void;
  onQuickAddToCart?: (product: Product, index: number) => void;
  onAddToCart?: (product: Product) => void;
  listName?: string;
  listId?: string;
}

export const ProductGrid: React.FC<ProductGridProps> = ({
  products = PRODUCTS,
  selectedCategory: propCategory,
  initialCategory = 'All',
  onSelectCategory,
  onSelectProduct,
  onQuickAddToCart,
  onAddToCart,
  listName = 'Main Catalog',
  listId = 'cat_main'
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('All');
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sortBy, setSortBy] = useState<'featured' | 'price_low' | 'price_high' | 'rating' | 'newest'>('featured');
  const [currentCategory, setCurrentCategory] = useState(propCategory || initialCategory || 'All');

  useEffect(() => {
    if (propCategory) {
      setCurrentCategory(propCategory);
    } else if (initialCategory) {
      setCurrentCategory(initialCategory);
    }
  }, [propCategory, initialCategory]);

  const handleCategorySelect = (cat: string) => {
    setCurrentCategory(cat);
    if (onSelectCategory) {
      onSelectCategory(cat);
    }
  };

  const handleAddToCart = (product: Product, index: number) => {
    if (onQuickAddToCart) {
      onQuickAddToCart(product, index);
    } else if (onAddToCart) {
      onAddToCart(product);
    }
  };

  const productList = products || PRODUCTS || [];

  // Filter products based on search, category, brand, and maxPrice
  const filteredProducts = useMemo(() => {
    return productList.filter((p) => {
      const matchesCategory = currentCategory === 'All' || p.category === currentCategory;
      const matchesBrand = selectedBrand === 'All' || p.brand === selectedBrand;
      const matchesPrice = p.price <= maxPrice;
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.sku.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesCategory && matchesBrand && matchesPrice && matchesSearch;
    }).sort((a, b) => {
      if (sortBy === 'price_low') return a.price - b.price;
      if (sortBy === 'price_high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      if (sortBy === 'newest') return b.id.localeCompare(a.id);
      return (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0);
    });
  }, [productList, currentCategory, selectedBrand, maxPrice, searchTerm, sortBy]);

  // Log search event when user types in search box
  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchTerm.trim()) {
      logTrackingEvent('search', {
        search_term: searchTerm.trim(),
        item_list_id: listId,
        item_list_name: listName,
        results_count: filteredProducts.length
      });
    }
  };

  // Log view_item_list whenever the list changes
  useEffect(() => {
    if (filteredProducts.length > 0) {
      logEcommerceEvent('view_item_list', {
        item_list_id: listId,
        item_list_name: `${listName} - ${currentCategory}`,
        items: filteredProducts.slice(0, 12).map((p, idx) => ({
          item_id: p.id,
          item_name: p.name,
          price: p.price,
          item_brand: p.brand,
          item_category: p.category,
          index: idx + 1,
          currency: 'USD'
        }))
      });
    }
  }, [currentCategory, selectedBrand, maxPrice, sortBy, listName, listId]);

  const resetFilters = () => {
    handleCategorySelect('All');
    setSelectedBrand('All');
    setMaxPrice(2500);
    setSearchTerm('');
    setSortBy('featured');
  };

  return (
    <div className="w-full space-y-6">
      {/* Search & Filter Header Bar */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 md:p-6 shadow-sm flex flex-col lg:flex-row items-center justify-between gap-4">
        {/* Search Bar */}
        <form onSubmit={handleSearchSubmit} className="relative w-full lg:w-96">
          <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search headphones, laptops, cameras, SKUs..."
            className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 focus:outline-none focus:border-blue-500 focus:bg-white transition-all placeholder:text-slate-400"
          />
        </form>

        {/* Filter Controls */}
        <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto justify-between lg:justify-end">
          {/* Brand Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Brand:</span>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="All">All Brands ({BRANDS.length})</option>
              {BRANDS.map((b) => (
                <option key={b} value={b}>
                  {b}
                </option>
              ))}
            </select>
          </div>

          {/* Sort Selector */}
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-500">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-800 focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="featured">Featured First</option>
              <option value="price_low">Price: Low to High</option>
              <option value="price_high">Price: High to Low</option>
              <option value="rating">Best Rated</option>
              <option value="newest">Newest Arrivals</option>
            </select>
          </div>

          {/* Reset Filters */}
          <button
            onClick={resetFilters}
            className="p-2 text-slate-400 hover:text-slate-700 hover:bg-slate-100 rounded-xl transition-all cursor-pointer"
            title="Reset All Filters"
          >
            <RefreshCcw className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Category Pills Bar */}
      <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => handleCategorySelect(cat)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
              currentCategory === cat
                ? 'bg-slate-900 text-white shadow-md shadow-slate-900/10'
                : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Results Meta Info */}
      <div className="flex items-center justify-between text-xs text-slate-500 px-1">
        <div>
          Showing <span className="font-bold text-slate-900">{filteredProducts.length}</span> of{' '}
          <span className="font-semibold text-slate-700">{productList.length}</span> products
          {currentCategory !== 'All' && <span> in <strong className="text-blue-600">{currentCategory}</strong></span>}
        </div>
        <div className="text-[11px] font-mono text-slate-400 bg-slate-100 px-2 py-0.5 rounded-md">
          List: {listId}
        </div>
      </div>

      {/* Products Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center space-y-3">
          <Layers className="w-10 h-10 text-slate-300 mx-auto" />
          <h3 className="text-base font-bold text-slate-800">No matching products found</h3>
          <p className="text-xs text-slate-500 max-w-sm mx-auto">
            Try adjusting your search criteria, category selection, or price filters.
          </p>
          <button
            onClick={resetFilters}
            className="mt-2 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-semibold shadow-sm hover:bg-blue-500 transition-all cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {filteredProducts.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              index={idx}
              onSelectProduct={onSelectProduct}
              onQuickAddToCart={(p) => handleAddToCart(p, idx)}
            />
          ))}
        </div>
      )}
    </div>
  );
};
