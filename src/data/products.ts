import { Product } from '../types';

import headphonesImg from '../assets/images/headphones_product_1784809282184.jpg';
import smartwatchImg from '../assets/images/smartwatch_product_1784809295989.jpg';
import keyboardImg from '../assets/images/keyboard_product_1784809310468.jpg';

export const PRODUCTS: Product[] = [
  {
    id: 'prod_aura_01',
    sku: 'AUD-AURA-01',
    name: 'Aura Studio Wireless ANC Headphones',
    brand: 'Aura',
    category: 'Audio & Electronics',
    subCategory: 'Headphones',
    price: 299.00,
    originalPrice: 349.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 128,
    description: 'Masterfully crafted studio headphones with active adaptive noise cancellation, 45-hour battery life, spatial audio, and memory foam ear cushions.',
    features: [
      'Adaptive Hybrid Noise Cancellation (up to -40dB)',
      '40mm Custom Beryllium Dynamic Drivers',
      'Lossless LDAC & Bluetooth 5.3',
      'Fast charge: 10 min charge for 5 hours playback'
    ],
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Matte Black', value: 'Matte Black' },
        { id: 'v2', name: 'Pearl White', value: 'Pearl White' },
        { id: 'v3', name: 'Midnight Navy', value: 'Midnight Navy' }
      ]
    },
    image: headphonesImg,
    inStock: true
  },
  {
    id: 'prod_aether_02',
    sku: 'WR-AETH-02',
    name: 'Aether Horizon Titanium Smartwatch',
    brand: 'Aether',
    category: 'Wearables',
    subCategory: 'Smartwatches',
    price: 189.00,
    originalPrice: 219.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 94,
    description: 'Aerospace-grade titanium alloy smartwatch with sapphire crystal OLED screen, ECG monitor, dual-frequency GPS, and 14-day battery reserve.',
    features: [
      'Grade 5 Titanium Casing with Sapphire Glass',
      'Continuous ECG, SpO2 & Heart Rate Tracking',
      '50m Water Resistance (5 ATM)',
      'Dual-Band L1+L5 Precision GPS Navigation'
    ],
    variants: {
      type: 'Color',
      options: [
        { id: 'v4', name: 'Titanium Grey', value: 'Titanium Grey' },
        { id: 'v5', name: 'Rose Gold', value: 'Rose Gold' },
        { id: 'v6', name: 'Alpine Orange', value: 'Alpine Orange' }
      ]
    },
    image: smartwatchImg,
    inStock: true
  },
  {
    id: 'prod_luminary_03',
    sku: 'KB-LUM-03',
    name: 'Luminary Pro 75% Wireless Keyboard',
    brand: 'Luminary',
    category: 'Computer Accessories',
    subCategory: 'Keyboards',
    price: 149.00,
    originalPrice: 169.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 210,
    description: 'Hot-swappable 75% wireless mechanical keyboard featuring gasket-mounted acoustic dampers, south-facing RGB illumination, and tri-mode connectivity.',
    features: [
      'Gasket Mount Design with Poron Foam Sound Dampening',
      'Hot-Swappable PCB (3-pin & 5-pin compatible)',
      'Tri-Mode: 2.4GHz Wireless, Bluetooth 5.1 & USB-C',
      'CNC Aluminum Knob & Custom Keycaps'
    ],
    variants: {
      type: 'Switch Type',
      options: [
        { id: 'v7', name: 'Tactile Brown', value: 'Tactile Brown' },
        { id: 'v8', name: 'Linear Red', value: 'Linear Red' },
        { id: 'v9', name: 'Clicky Blue', value: 'Clicky Blue' }
      ]
    },
    image: keyboardImg,
    inStock: true
  }
];
