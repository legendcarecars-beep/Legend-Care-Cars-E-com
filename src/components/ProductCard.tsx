import React from 'react';
import { Product } from '../types';
import { Star, Eye, ShoppingCart, Zap, CheckCircle2 } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  index: number;
  onSelectProduct: (product: Product, index: number) => void;
  onQuickAddToCart: (product: Product, index: number) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  index,
  onSelectProduct,
  onQuickAddToCart,
}) => {
  const defaultVariant = product.variants.options[0]?.value || '';

  return (
    <div className="bg-slate-900/80 border border-slate-800 hover:border-indigo-500/50 rounded-2xl overflow-hidden shadow-xl hover:shadow-2xl hover:shadow-indigo-500/10 transition-all duration-300 flex flex-col group">
      
      {/* Top Banner & Image */}
      <div className="relative aspect-square bg-slate-950 overflow-hidden cursor-pointer" onClick={() => onSelectProduct(product, index)}>
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        
        {/* Category & Badge */}
        <div className="absolute top-3 left-3 flex flex-col gap-1">
          <span className="bg-slate-900/80 backdrop-blur text-slate-200 text-xs px-2.5 py-1 rounded-md font-medium border border-slate-700/80 shadow-md">
            {product.category}
          </span>
          {product.originalPrice && (
            <span className="bg-emerald-500/90 text-white text-[11px] font-bold px-2 py-0.5 rounded-md shadow-md">
              Save ${(product.originalPrice - product.price).toFixed(0)}
            </span>
          )}
        </div>

        {/* Index Badge for view_item_list */}
        <div className="absolute top-3 right-3 bg-indigo-950/80 text-indigo-300 text-[11px] font-mono px-2 py-0.5 rounded-md border border-indigo-700/50">
          Position #{index + 1}
        </div>

        {/* Quick View Hover Overlay */}
        <div className="absolute inset-0 bg-slate-950/60 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center justify-center p-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelectProduct(product, index);
            }}
            className="bg-white text-slate-900 font-semibold px-4 py-2.5 rounded-xl text-sm flex items-center gap-2 shadow-xl hover:bg-slate-100 transition-colors"
          >
            <Eye className="w-4 h-4 text-indigo-600" />
            <span>Inspect Product Page</span>
          </button>
        </div>
      </div>

      {/* Product Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1.5">
            <span className="font-mono text-indigo-400">{product.sku}</span>
            <div className="flex items-center gap-1 text-amber-400 font-medium">
              <Star className="w-3.5 h-3.5 fill-amber-400" />
              <span>{product.rating}</span>
              <span className="text-slate-500">({product.reviewCount})</span>
            </div>
          </div>

          <h3
            onClick={() => onSelectProduct(product, index)}
            className="text-base font-semibold text-slate-100 group-hover:text-indigo-300 transition-colors cursor-pointer line-clamp-1"
          >
            {product.name}
          </h3>

          <p className="text-xs text-slate-400 mt-2 line-clamp-2 leading-relaxed">
            {product.description}
          </p>
        </div>

        {/* Pricing & CTA */}
        <div className="mt-5 pt-4 border-t border-slate-800/80">
          
          <div className="flex items-baseline justify-between mb-3">
            <div>
              <span className="text-2xl font-bold text-white tracking-tight">
                ${product.price.toFixed(2)}
              </span>
              {product.originalPrice && (
                <span className="text-xs text-slate-500 line-through ml-2 font-mono">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>
            <span className="text-[11px] text-slate-400 font-mono">
              Variant: <span className="text-slate-200">{defaultVariant}</span>
            </span>
          </div>

          {/* Action Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => onSelectProduct(product, index)}
              className="bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium py-2 px-3 rounded-lg border border-slate-700 transition-colors flex items-center justify-center gap-1.5"
            >
              <Eye className="w-3.5 h-3.5 text-slate-400" />
              <span>Details</span>
            </button>

            <button
              onClick={() => onQuickAddToCart(product, index)}
              className="bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold py-2 px-3 rounded-lg transition-all shadow-md shadow-indigo-600/20 flex items-center justify-center gap-1.5 active:scale-95"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>+ Add to Cart</span>
            </button>
          </div>

          {/* Analytics Helper Note */}
          <div className="mt-3 bg-slate-950/60 rounded-md p-2 border border-slate-800/80 flex items-start gap-1.5 text-[11px] text-slate-400">
            <Zap className="w-3.5 h-3.5 text-amber-400 shrink-0 mt-0.5" />
            <span>
              Clicking <strong className="text-indigo-300">Details</strong> fires <code className="text-indigo-300 font-mono">select_item</code>. <strong className="text-indigo-300">Add to Cart</strong> fires <code className="text-indigo-300 font-mono">add_to_cart</code>.
            </span>
          </div>

        </div>

      </div>
    </div>
  );
};
