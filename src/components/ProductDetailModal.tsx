import React, { useState, useEffect } from 'react';
import { Product, ProductVariant } from '../types';
import { X, Star, ShoppingBag, Check, Zap, Code, ShieldCheck, Truck } from 'lucide-react';
import { logEcommerceEvent, formatProductToGA4Item } from '../utils/tracking';

interface ProductDetailModalProps {
  product: Product | null;
  isOpen: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, selectedVariants: Record<string, string>, quantity: number) => void;
}

export const ProductDetailModal: React.FC<ProductDetailModalProps> = ({
  product,
  isOpen,
  onClose,
  onAddToCart
}) => {
  if (!isOpen || !product) return null;

  const [selectedVariant, setSelectedVariant] = useState<string>(
    product.variants.options[0]?.value || ''
  );
  const [quantity, setQuantity] = useState<number>(1);
  const [showPayloadPreview, setShowPayloadPreview] = useState<boolean>(true);

  // Trigger view_item on render/opening
  useEffect(() => {
    if (product) {
      logEcommerceEvent('view_item', {
        currency: product.currency,
        value: product.price,
        items: [formatProductToGA4Item(product, 0, 1, selectedVariant)]
      });
    }
  }, [product]);

  const variantType = product.variants.type;

  const calculatedTotal = product.price * quantity;

  // Real-time preview payload for add_to_cart
  const previewPayload = {
    event: 'add_to_cart',
    ecommerce: {
      currency: product.currency,
      value: calculatedTotal,
      items: [
        {
          item_id: product.id,
          item_name: product.name,
          price: product.price,
          quantity: quantity,
          item_brand: product.brand,
          item_category: product.category,
          item_category2: product.subCategory,
          item_variant: `${variantType}: ${selectedVariant}`,
          currency: product.currency
        }
      ]
    }
  };

  const handleAddToCart = () => {
    onAddToCart(product, { [variantType]: selectedVariant }, quantity);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
      <div
        className="bg-slate-900 border border-slate-800 rounded-2xl max-w-4xl w-full overflow-hidden shadow-2xl my-8 relative flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white rounded-full transition-colors border border-slate-700/80 shadow-md"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Left Column: Product Photo & DataLayer Tag info */}
        <div className="md:w-1/2 bg-slate-950 p-6 flex flex-col justify-between border-b md:border-b-0 md:border-r border-slate-800">
          <div>
            <div className="relative aspect-square rounded-xl overflow-hidden border border-slate-800 mb-4 bg-slate-900">
              <img
                src={product.image}
                alt={product.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-3 left-3 bg-indigo-950/90 backdrop-blur text-indigo-300 text-xs px-3 py-1 rounded-md border border-indigo-700/60 font-mono flex items-center gap-1.5 shadow-lg">
                <Zap className="w-3.5 h-3.5 text-amber-400" />
                <span>Triggered: view_item</span>
              </div>
            </div>

            {/* Feature checklist */}
            <div className="space-y-2 mt-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Key Highlights</h4>
              {product.features.map((feat, idx) => (
                <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                  <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-1">
              <Truck className="w-4 h-4 text-indigo-400" />
              <span>Free Express Shipping</span>
            </div>
            <div className="flex items-center gap-1">
              <ShieldCheck className="w-4 h-4 text-indigo-400" />
              <span>2 Year Warranty</span>
            </div>
          </div>
        </div>

        {/* Right Column: Options & Live Tracking Payload */}
        <div className="md:w-1/2 p-6 flex flex-col justify-between">
          <div>
            
            {/* Header */}
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span className="font-mono text-indigo-400">{product.brand} • {product.sku}</span>
              <div className="flex items-center gap-1 text-amber-400 font-medium">
                <Star className="w-4 h-4 fill-amber-400" />
                <span>{product.rating}</span>
                <span className="text-slate-500">({product.reviewCount} reviews)</span>
              </div>
            </div>

            <h2 className="text-2xl font-bold text-white mb-2">{product.name}</h2>
            
            <p className="text-xs text-slate-300 leading-relaxed mb-4">
              {product.description}
            </p>

            <div className="text-3xl font-extrabold text-white mb-6 tracking-tight">
              ${product.price.toFixed(2)}
              {product.originalPrice && (
                <span className="text-sm font-normal text-slate-500 line-through ml-3 font-mono">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
            </div>

            {/* Variant Selector */}
            <div className="mb-5">
              <label className="block text-xs font-semibold text-slate-300 uppercase tracking-wider mb-2">
                Select {variantType}: <span className="text-indigo-400 capitalize">{selectedVariant}</span>
              </label>
              <div className="grid grid-cols-3 gap-2">
                {product.variants.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setSelectedVariant(option.value)}
                    className={`py-2 px-3 rounded-lg text-xs font-medium border transition-all ${
                      selectedVariant === option.value
                        ? 'bg-indigo-600/30 border-indigo-500 text-white shadow-indigo-500/20'
                        : 'bg-slate-800/80 border-slate-700 text-slate-300 hover:bg-slate-700'
                    }`}
                  >
                    {option.name}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="mb-6 flex items-center justify-between bg-slate-950 p-3 rounded-xl border border-slate-800">
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">Quantity:</span>
              <div className="flex items-center space-x-3">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 font-bold flex items-center justify-center transition-colors border border-slate-700"
                >
                  -
                </button>
                <span className="font-mono text-base font-bold text-white w-6 text-center">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-8 h-8 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 font-bold flex items-center justify-center transition-colors border border-slate-700"
                >
                  +
                </button>
              </div>
            </div>

            {/* Live DataLayer Payload Inspector Toggle */}
            <div className="mb-6 bg-slate-950 rounded-xl p-3 border border-slate-800">
              <button
                onClick={() => setShowPayloadPreview(!showPayloadPreview)}
                className="w-full flex items-center justify-between text-xs font-mono text-indigo-300 hover:text-indigo-200"
              >
                <div className="flex items-center gap-1.5">
                  <Code className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Expected GA4 add_to_cart Payload</span>
                </div>
                <span className="text-[10px] bg-slate-800 px-2 py-0.5 rounded text-slate-400">
                  {showPayloadPreview ? 'Hide' : 'Show Code'}
                </span>
              </button>

              {showPayloadPreview && (
                <div className="mt-2 pt-2 border-t border-slate-800">
                  <pre className="text-[10px] font-mono text-emerald-400 bg-slate-900/90 p-2.5 rounded-lg overflow-x-auto max-h-36 scrollbar-thin">
                    {JSON.stringify(previewPayload, null, 2)}
                  </pre>
                </div>
              )}
            </div>

          </div>

          {/* Add to Cart CTA */}
          <button
            onClick={handleAddToCart}
            id="btn-modal-add-to-cart"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold py-3.5 px-6 rounded-xl shadow-lg shadow-indigo-600/30 flex items-center justify-center gap-2 transition-all active:scale-[0.98]"
          >
            <ShoppingBag className="w-5 h-5" />
            <span>Add to Cart (${calculatedTotal.toFixed(2)})</span>
          </button>

        </div>
      </div>
    </div>
  );
};
