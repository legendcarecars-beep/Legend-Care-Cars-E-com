import { Product } from '../types';

import headphonesImg from '../assets/images/headphones_product_1784809282184.jpg';
import smartwatchImg from '../assets/images/smartwatch_product_1784809295989.jpg';
import keyboardImg from '../assets/images/keyboard_product_1784809310468.jpg';

export const CATEGORIES = [
  'All',
  'Audio & Electronics',
  'Computers & Laptops',
  'Cameras & Optics',
  'Keyboards & Mice',
  'Wearables & Smartwatches',
  'Displays & Monitors',
  'Mobile & Accessories',
  'Memory & Storage',
  'Gaming & Furniture',
] as const;

export const BRANDS = [
  'Apex',
  'Aura',
  'Luminary',
  'VisionCraft',
  'SoundForge',
  'CoreTech',
  'Swift',
  'RazerTech',
  'SonicPulse',
  'Horizon',
  'Titan',
  'Volt',
] as const;

export const PRODUCTS: Product[] = [
  // 1. Headphones
  {
    id: 'prod_headphone_01',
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
    stockStatus: 'In Stock',
    stockCount: 42,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Matte Black', value: 'Matte Black' },
        { id: 'v2', name: 'Pearl White', value: 'Pearl White' },
        { id: 'v3', name: 'Midnight Navy', value: 'Midnight Navy' }
      ]
    },
    images: [
      headphonesImg,
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    image: headphonesImg,
    inStock: true,
    isFeatured: true,
    isBestSeller: true,
    reviews: [
      { id: 'r1', author: 'Mark T.', rating: 5, comment: 'Best spatial audio headphones I have tested this year!', date: '2026-06-12', verified: true },
      { id: 'r2', author: 'Sarah K.', rating: 5, comment: 'Active noise cancellation works flawlessly during flights.', date: '2026-07-01', verified: true }
    ]
  },
  {
    id: 'prod_headphone_02',
    sku: 'AUD-SONIC-02',
    name: 'SonicPulse Pro In-Ear Earbuds',
    brand: 'SonicPulse',
    category: 'Audio & Electronics',
    subCategory: 'Headphones',
    price: 129.00,
    originalPrice: 159.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 86,
    description: 'Ergonomic true wireless earbuds with active noise cancellation, dual micro-drivers, and IPX7 water resistance for intense workouts.',
    features: [
      'Active Noise Cancellation & Transparency Mode',
      '32 Hours Total Playback with Wireless Charging Case',
      'IPX7 Sweat & Water Protection',
      'Touch Controls & Voice Assistant Support'
    ],
    stockStatus: 'In Stock',
    stockCount: 28,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Charcoal Black', value: 'Charcoal Black' },
        { id: 'v2', name: 'Frost White', value: 'Frost White' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1590658268037-6bf12165a8df?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFlashSale: true
  },

  // 2. Laptop
  {
    id: 'prod_laptop_01',
    sku: 'LAP-APEX-16',
    name: 'Apex Studio Ultra 16 Pro Laptop',
    brand: 'Apex',
    category: 'Computers & Laptops',
    subCategory: 'Laptops',
    price: 1899.00,
    originalPrice: 2199.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 94,
    description: 'Next-gen creator workstation powered by 16-core CPU, RTX 4080 GPU, 32GB DDR5 RAM, and 16" 120Hz Mini-LED 3.2K Display.',
    features: [
      '16-Core Ultra AI Engine Processor',
      '16" 3.2K Mini-LED 120Hz HDR Display (100% DCI-P3)',
      '32GB LPDDR5X RAM & 1TB PCIe 4.0 NVMe SSD',
      'Vapor Chamber Thermal Cooling Architecture'
    ],
    stockStatus: 'In Stock',
    stockCount: 15,
    variants: {
      type: 'RAM / Storage',
      options: [
        { id: 'v1', name: '32GB / 1TB SSD', value: '32GB / 1TB SSD' },
        { id: 'v2', name: '64GB / 2TB SSD', value: '64GB / 2TB SSD' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod_laptop_02',
    sku: 'LAP-SWIFT-14',
    name: 'Swift Air 14 Featherlight Ultrabook',
    brand: 'Swift',
    category: 'Computers & Laptops',
    subCategory: 'Laptops',
    price: 999.00,
    originalPrice: 1199.00,
    currency: 'USD',
    rating: 4.6,
    reviewCount: 52,
    description: 'Ultra-portable 1.1kg magnesium laptop with OLED touchscreen, 20-hour battery life, and instant wake biometric security.',
    features: [
      '14" 2.8K 90Hz OLED NanoEdge Touchscreen',
      '16GB RAM & 512GB PCIe Gen4 SSD',
      'Featherlight 1.1kg Magnesium Alloy Chassis',
      'All-day 20-Hour Battery Reserve'
    ],
    stockStatus: 'Low Stock',
    stockCount: 4,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Space Grey', value: 'Space Grey' },
        { id: 'v2', name: 'Silver Sky', value: 'Silver Sky' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1541807084-5c52b6b3adef?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 3. Camera
  {
    id: 'prod_camera_01',
    sku: 'CAM-VISION-8K',
    name: 'VisionCraft FX8 Full-Frame Cinema Camera',
    brand: 'VisionCraft',
    category: 'Cameras & Optics',
    subCategory: 'Cameras',
    price: 2499.00,
    originalPrice: 2799.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 61,
    description: 'Professional 45MP full-frame mirrorless camera with 8K RAW internal recording, 5-axis sensor stabilization, and AI subject tracking AF.',
    features: [
      '45MP Full-Frame BSI CMOS Sensor',
      '8K 60fps & 4K 120fps Uncompressed RAW Video',
      '8-Stop In-Body Image Stabilization (IBIS)',
      'Dual CFexpress Type B & SD UHS-II Card Slots'
    ],
    stockStatus: 'In Stock',
    stockCount: 11,
    variants: {
      type: 'Bundle',
      options: [
        { id: 'v1', name: 'Body Only', value: 'Body Only' },
        { id: 'v2', name: 'Body + 24-70mm f/2.8 Lens', value: 'Body + 24-70mm Lens' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod_camera_02',
    sku: 'CAM-HORIZON-VLOG',
    name: 'Horizon Pocket 4K Compact Vlog Camera',
    brand: 'Horizon',
    category: 'Cameras & Optics',
    subCategory: 'Cameras',
    price: 499.00,
    originalPrice: 599.00,
    currency: 'USD',
    rating: 4.6,
    reviewCount: 112,
    description: 'Ultra-compact 4K vlog camera featuring a flip-out selfie touchscreen, 3-capsule directional microphone, and face-priority auto exposure.',
    features: [
      '1.0-type Stacked CMOS Sensor with F1.8 Bright Lens',
      '4K 60p Video with Real-Time Eye Autofocus',
      '3-Capsule Directional Mic with Windscreen Included',
      'One-Touch Product Showcase Setting'
    ],
    stockStatus: 'In Stock',
    stockCount: 35,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Black', value: 'Black' },
        { id: 'v2', name: 'White', value: 'White' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 4. Keyboard
  {
    id: 'prod_keyboard_01',
    sku: 'KB-LUM-03',
    name: 'Luminary Pro 75% Wireless Mechanical Keyboard',
    brand: 'Luminary',
    category: 'Keyboards & Mice',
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
    stockStatus: 'In Stock',
    stockCount: 60,
    variants: {
      type: 'Switch Type',
      options: [
        { id: 'v7', name: 'Tactile Brown', value: 'Tactile Brown' },
        { id: 'v8', name: 'Linear Red', value: 'Linear Red' },
        { id: 'v9', name: 'Clicky Blue', value: 'Clicky Blue' }
      ]
    },
    images: [
      keyboardImg,
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80'
    ],
    image: keyboardImg,
    inStock: true,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod_keyboard_02',
    sku: 'KB-RAZER-PRO',
    name: 'RazerTech Huntsman Ergonomic Split Keyboard',
    brand: 'RazerTech',
    category: 'Keyboards & Mice',
    subCategory: 'Keyboards',
    price: 199.00,
    originalPrice: 229.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 45,
    description: 'Split ergonomic mechanical keyboard designed to prevent wrist strain during long coding and typing sessions with magnetic memory foam palm rests.',
    features: [
      'Split Ortholinear Key Layout with Adjustable Tent Angle',
      'Silent Optical Switches rated for 100 Million Keystrokes',
      'Integrated OLED Smart Display for Macro Status',
      'Per-Key RGB Lighting with Custom Profiles'
    ],
    stockStatus: 'In Stock',
    stockCount: 19,
    variants: {
      type: 'Layout',
      options: [
        { id: 'v1', name: 'ANSI Standard', value: 'ANSI Standard' },
        { id: 'v2', name: 'ISO International', value: 'ISO International' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 5. Mouse
  {
    id: 'prod_mouse_01',
    sku: 'MSE-APEX-WIRELESS',
    name: 'Apex Precision Wireless Ergonomic Mouse',
    brand: 'Apex',
    category: 'Keyboards & Mice',
    subCategory: 'Mouse',
    price: 89.00,
    originalPrice: 109.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 175,
    description: 'Ergonomic precision mouse with MagSpeed electromagnetic scroll wheel, 8000 DPI track-on-glass sensor, and 70-day rechargeable battery.',
    features: [
      'MagSpeed Quiet Electromagnetic Scrolling',
      '8,000 DPI Darkfield Sensor (Tracks on Glass)',
      'Multi-Device Pairing (Up to 3 Devices)',
      'Customizable Thumb Controls & Gesture Button'
    ],
    stockStatus: 'In Stock',
    stockCount: 55,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Graphite', value: 'Graphite' },
        { id: 'v2', name: 'Pale Grey', value: 'Pale Grey' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'prod_mouse_02',
    sku: 'MSE-TITAN-LIGHT',
    name: 'Titan Ultralight 49g Gaming Mouse',
    brand: 'Titan',
    category: 'Keyboards & Mice',
    subCategory: 'Mouse',
    price: 79.00,
    originalPrice: 99.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 88,
    description: 'Featherweight 49g wireless esports gaming mouse with 26,000 DPI optical sensor, 4K polling rate support, and zero lag 2.4GHz wireless connection.',
    features: [
      'Featherlight 49g Magnesium Honeycomb Chassis',
      '26,000 DPI Optical Sensor with 650 IPS Tracking',
      '4,000Hz Wireless Dongle Included',
      '80-Hour Battery Life & Pure Virgin PTFE Skates'
    ],
    stockStatus: 'In Stock',
    stockCount: 30,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Matte White', value: 'Matte White' },
        { id: 'v2', name: 'Obsidian Black', value: 'Obsidian Black' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFlashSale: true
  },

  // 6. Smart Watch
  {
    id: 'prod_smartwatch_01',
    sku: 'WR-AETH-02',
    name: 'Aether Horizon Titanium Smartwatch',
    brand: 'Aether',
    category: 'Wearables & Smartwatches',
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
    stockStatus: 'In Stock',
    stockCount: 22,
    variants: {
      type: 'Color',
      options: [
        { id: 'v4', name: 'Titanium Grey', value: 'Titanium Grey' },
        { id: 'v5', name: 'Rose Gold', value: 'Rose Gold' },
        { id: 'v6', name: 'Alpine Orange', value: 'Alpine Orange' }
      ]
    },
    images: [
      smartwatchImg,
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    image: smartwatchImg,
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod_smartwatch_02',
    sku: 'WR-VOLT-PULSE',
    name: 'Volt Sport Active GPS Smartband',
    brand: 'Volt',
    category: 'Wearables & Smartwatches',
    subCategory: 'Smartwatches',
    price: 79.00,
    originalPrice: 99.00,
    currency: 'USD',
    rating: 4.5,
    reviewCount: 140,
    description: 'Sleek fitness tracker with AMOLED always-on display, 120 sports modes, sleep quality analyzer, and 10-day battery life.',
    features: [
      '1.47" Curved AMOLED Always-On Display',
      '120 Workout & Sport Recognition Modes',
      '24/7 Oxygen Saturation & Stress Monitoring',
      'Submersible to 50 Meters'
    ],
    stockStatus: 'In Stock',
    stockCount: 80,
    variants: {
      type: 'Strap Material',
      options: [
        { id: 'v1', name: 'Silicone Black', value: 'Silicone Black' },
        { id: 'v2', name: 'Nylon Loop Green', value: 'Nylon Loop Green' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
      smartwatchImg
    ],
    image: 'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 7. Monitor
  {
    id: 'prod_monitor_01',
    sku: 'MON-VISION-4K',
    name: 'VisionCraft 32" 4K QD-OLED 240Hz Monitor',
    brand: 'VisionCraft',
    category: 'Displays & Monitors',
    subCategory: 'Monitors',
    price: 899.00,
    originalPrice: 1099.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 78,
    description: 'Mind-blowing Quantum Dot OLED 4K gaming monitor featuring 240Hz refresh rate, 0.03ms response time, DisplayHDR True Black 400, and USB-C 90W power delivery.',
    features: [
      '32" 3840x2160 QD-OLED Panel with 240Hz Refresh Rate',
      'Ultra-Fast 0.03ms GtG Response Time',
      '99.3% DCI-P3 Color Gamut with Factory Calibration Delta E < 2',
      'USB-C Port with 90W Power Delivery & KVM Switch'
    ],
    stockStatus: 'In Stock',
    stockCount: 14,
    variants: {
      type: 'Screen Curve',
      options: [
        { id: 'v1', name: 'Flat Panel', value: 'Flat Panel' },
        { id: 'v2', name: '1700R Curved', value: '1700R Curved' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod_monitor_02',
    sku: 'MON-CORE-ULTRA',
    name: 'CoreTech 27" QHD 180Hz IPS Ergonomic Monitor',
    brand: 'CoreTech',
    category: 'Displays & Monitors',
    subCategory: 'Monitors',
    price: 299.00,
    originalPrice: 349.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 105,
    description: 'Crisp 2560x1440 IPS gaming monitor with 180Hz refresh rate, 1ms response, G-Sync compatibility, and full ergonomic tilt/swivel/pivot stand.',
    features: [
      '27" QHD Fast IPS Display (2560 x 1440)',
      '180Hz Refresh Rate & 1ms Motion Blur Reduction',
      'NVIDIA G-Sync & AMD FreeSync Premium Certified',
      'Height, Tilt, Swivel & 90-degree Pivot Adjustment'
    ],
    stockStatus: 'In Stock',
    stockCount: 26,
    variants: {
      type: 'Stand',
      options: [
        { id: 'v1', name: 'Ergonomic Desktop Stand', value: 'Ergonomic Stand' },
        { id: 'v2', name: 'Desk Mount Arm Included', value: 'Desk Arm Bundle' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 8. Phone
  {
    id: 'prod_phone_01',
    sku: 'PH-APEX-MAX',
    name: 'Apex Horizon Pro Max 5G Smartphone',
    brand: 'Apex',
    category: 'Mobile & Accessories',
    subCategory: 'Phone',
    price: 1199.00,
    originalPrice: 1299.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 165,
    description: 'Flagship smartphone featuring ceramic glass, 200MP quad camera with 10x periscope zoom, 5000mAh battery, and 6.8" LPTO 120Hz display.',
    features: [
      '6.8" LTPO AMOLED 120Hz Quad-Curved Display',
      '200MP Main + 50MP Periscope 10x Optical Zoom',
      'Snapdragon 8 Gen 3 Platform with AI Neural Engine',
      '80W Wired & 50W Fast Wireless Turbo Charging'
    ],
    stockStatus: 'In Stock',
    stockCount: 32,
    variants: {
      type: 'Storage',
      options: [
        { id: 'v1', name: '256GB / 12GB RAM', value: '256GB' },
        { id: 'v2', name: '512GB / 16GB RAM', value: '512GB' },
        { id: 'v3', name: '1TB / 16GB RAM', value: '1TB' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod_phone_02',
    sku: 'PH-SWIFT-MINI',
    name: 'Swift Pocket Compact 5G Phone',
    brand: 'Swift',
    category: 'Mobile & Accessories',
    subCategory: 'Phone',
    price: 699.00,
    originalPrice: 799.00,
    currency: 'USD',
    rating: 4.6,
    reviewCount: 71,
    description: 'Compact 5.9" 5G smartphone delivering full flagship performance in a comfortable single-handed design with IP68 dust and water proofing.',
    features: [
      '5.9" FHD+ 120Hz OLED One-Hand Display',
      '50MP Dual Camera with Gimbal OIS Stabilization',
      'IP68 Submersible Waterproof Certification',
      'Dual Stereo Speakers tuned by DIRAC'
    ],
    stockStatus: 'In Stock',
    stockCount: 18,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Midnight Blue', value: 'Midnight Blue' },
        { id: 'v2', name: 'Sunset Copper', value: 'Sunset Copper' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFlashSale: true
  },

  // 9. Speaker
  {
    id: 'prod_speaker_01',
    sku: 'SPK-SOUND-BOOM',
    name: 'SoundForge 360 Spatial Bluetooth Speaker',
    brand: 'SoundForge',
    category: 'Audio & Electronics',
    subCategory: 'Speaker',
    price: 199.00,
    originalPrice: 239.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 130,
    description: 'Powerful 60W portable Bluetooth speaker with omnidirectional spatial audio, passive bass radiators, dynamic ambient light ring, and IP67 rating.',
    features: [
      '60W RMS Omnidirectional Spatial Audio System',
      'Dual Passive Radiators for Deep 40Hz Sub-Bass',
      'IP67 Dustproof, Waterproof & Floatable Design',
      '24 Hours Playtime + Built-in USB Powerbank Port'
    ],
    stockStatus: 'In Stock',
    stockCount: 45,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Rugged Black', value: 'Rugged Black' },
        { id: 'v2', name: 'Forest Camo', value: 'Forest Camo' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isBestSeller: true
  },
  {
    id: 'prod_speaker_02',
    sku: 'SPK-AURA-HOME',
    name: 'Aura Studio Wood & Brass Home Speaker',
    brand: 'Aura',
    category: 'Audio & Electronics',
    subCategory: 'Speaker',
    price: 349.00,
    originalPrice: 399.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 48,
    description: 'Luxury home acoustic speaker crafted from walnut wood and solid brass accents, with AirPlay 2, Spotify Connect, and audiophile DAC.',
    features: [
      'Solid Walnut Wood Cabinet with Tactile Brass Controls',
      'Hi-Res Wi-Fi Audio Streaming (AirPlay 2, Spotify, Tidal)',
      '120W High-Fidelity Dynamic Driver Array',
      'Room Calibration Microphone built-in'
    ],
    stockStatus: 'Low Stock',
    stockCount: 3,
    variants: {
      type: 'Wood Finish',
      options: [
        { id: 'v1', name: 'Dark Walnut', value: 'Dark Walnut' },
        { id: 'v2', name: 'Natural Oak', value: 'Natural Oak' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 10. Microphone
  {
    id: 'prod_mic_01',
    sku: 'MIC-SOUND-STUDIO',
    name: 'SoundForge Studio USB-C / XLR Condenser Mic',
    brand: 'SoundForge',
    category: 'Audio & Electronics',
    subCategory: 'Microphone',
    price: 159.00,
    originalPrice: 189.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 92,
    description: 'Dual USB-C and XLR studio condenser microphone with 24-bit/192kHz resolution, zero-latency headphone monitoring, and integrated pop filter.',
    features: [
      'Dual USB-C (Plug-and-Play) & Professional XLR Outputs',
      '24-bit / 192kHz Hi-Res Recording Quality',
      'Cardioid & Omnidirectional Polar Pick-up Patterns',
      'Touch Mute Sensor with RGB LED Status Indicator'
    ],
    stockStatus: 'In Stock',
    stockCount: 38,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Matte Black', value: 'Matte Black' },
        { id: 'v2', name: 'Brushed Silver', value: 'Brushed Silver' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true
  },
  {
    id: 'prod_mic_02',
    sku: 'MIC-SWIFT-STREAM',
    name: 'Swift Broadcast Dynamic Cardioid Mic',
    brand: 'Swift',
    category: 'Audio & Electronics',
    subCategory: 'Microphone',
    price: 219.00,
    originalPrice: 249.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 64,
    description: 'Broadcast-grade dynamic microphone optimized for podcasters and streamers, delivering warm, rich vocal tone with background noise isolation.',
    features: [
      'Custom Dynamic Capsule for Rich Vocal Resonance',
      'Internal Air-Suspension Shock Isolation',
      'Built-in High-Pass Filter and Mid-Range Boost Switches',
      'Heavy-Duty All-Metal Construction'
    ],
    stockStatus: 'In Stock',
    stockCount: 20,
    variants: {
      type: 'Mounting',
      options: [
        { id: 'v1', name: 'Desktop Stand Included', value: 'Desktop Stand' },
        { id: 'v2', name: 'Boom Arm Bundle', value: 'Boom Arm' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 11. SSD & Storage
  {
    id: 'prod_ssd_01',
    sku: 'SSD-CORE-NVME',
    name: 'CoreTech Gen5 NVMe M.2 2TB SSD',
    brand: 'CoreTech',
    category: 'Memory & Storage',
    subCategory: 'SSD',
    price: 229.00,
    originalPrice: 279.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 185,
    description: 'Blazing PCIe Gen5 x4 NVMe solid-state drive delivering read speeds up to 14,000 MB/s with custom aluminum heatsink.',
    features: [
      'PCIe Gen5 x4 Interface with NVMe 2.0 Protocol',
      'Up to 14,000 MB/s Sequential Read & 12,000 MB/s Write',
      'Custom Passive Aluminum Heatsink for Thermal Control',
      '5-Year Limited Warranty & 1,200 TBW Endurance'
    ],
    stockStatus: 'In Stock',
    stockCount: 50,
    variants: {
      type: 'Capacity',
      options: [
        { id: 'v1', name: '1TB', value: '1TB' },
        { id: 'v2', name: '2TB', value: '2TB' },
        { id: 'v3', name: '4TB', value: '4TB' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isBestSeller: true,
    isFlashSale: true
  },
  {
    id: 'prod_ssd_02',
    sku: 'SSD-TITAN-PORTABLE',
    name: 'Titan Shield Rugged 2TB Portable SSD',
    brand: 'Titan',
    category: 'Memory & Storage',
    subCategory: 'SSD',
    price: 179.00,
    originalPrice: 209.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 110,
    description: 'Ultra-durable rubberized external SSD withstands 3-meter drops and IP65 water exposure, with USB 3.2 Gen 2x2 2000MB/s transfer speeds.',
    features: [
      'USB 3.2 Gen 2x2 (20Gbps) up to 2,000 MB/s Read & Write',
      'IP65 Water & Dust Resistant Silicon Rubber Casing',
      '3-Meter Drop Protection & AES 256-bit Hardware Encryption',
      'Includes USB-C to USB-C & USB-C to USB-A Cables'
    ],
    stockStatus: 'In Stock',
    stockCount: 34,
    variants: {
      type: 'Capacity',
      options: [
        { id: 'v1', name: '1TB', value: '1TB' },
        { id: 'v2', name: '2TB', value: '2TB' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 12. Gaming Chair
  {
    id: 'prod_chair_01',
    sku: 'CHR-TITAN-PRO',
    name: 'Titan Stealth Ergonomic Gaming Chair',
    brand: 'Titan',
    category: 'Gaming & Furniture',
    subCategory: 'Gaming Chair',
    price: 449.00,
    originalPrice: 529.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 230,
    description: 'Premium ergonomic gaming seat engineered with cold-cure memory foam, magnetic memory foam head pillow, 4D armrests, and 165-degree recline.',
    features: [
      'Patent-Pending L-ADAPT Ergonomic Lumbar Support System',
      'High-Density Cold-Cure Foam & Prime 2.0 Leatherette',
      'Full 4D Armrests with Metal Mechanism',
      'Heavy-Duty Class 4 Hydraulics & Aluminum Wheel Base'
    ],
    stockStatus: 'In Stock',
    stockCount: 16,
    variants: {
      type: 'Material',
      options: [
        { id: 'v1', name: 'PU Leatherette Black', value: 'PU Leather Black' },
        { id: 'v2', name: 'SoftWeave Fabric Grey', value: 'SoftWeave Grey' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFeatured: true,
    isBestSeller: true
  },
  {
    id: 'prod_chair_02',
    sku: 'CHR-LUM-MESH',
    name: 'Luminary Breathable Mesh Executive Chair',
    brand: 'Luminary',
    category: 'Gaming & Furniture',
    subCategory: 'Gaming Chair',
    price: 329.00,
    originalPrice: 389.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 89,
    description: 'High-tech breathable mesh desk chair with dynamic spine pressure relief, 3D headrest, and synchronous tilt lock mechanism.',
    features: [
      'Full Korean Elastomer Breathable Mesh Mesh Back & Seat',
      'Dynamic Self-Adjusting Auto-Following Lumbar Support',
      '3D Adjustable Mesh Headrest & 3D Padded Armrests',
      'Synchronous 135-degree Recline with 3 Locking Positions'
    ],
    stockStatus: 'In Stock',
    stockCount: 22,
    variants: {
      type: 'Frame Color',
      options: [
        { id: 'v1', name: 'Obsidian Black Frame', value: 'Black Frame' },
        { id: 'v2', name: 'Alpine White Frame', value: 'White Frame' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 13. Additional Headphones
  {
    id: 'prod_headphone_03',
    sku: 'AUD-SOUND-STUDIO',
    name: 'SoundForge Monitor X Open-Back Headphones',
    brand: 'SoundForge',
    category: 'Audio & Electronics',
    subCategory: 'Headphones',
    price: 249.00,
    originalPrice: 289.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 74,
    description: 'Open-back audiophile monitor headphones featuring 50mm Planar Magnetic drivers for precise mixing, mastering, and acoustic detail.',
    features: [
      '50mm Ultra-Thin Planar Magnetic Transducers',
      'Acoustically Transparent Open-Back Honeycomb Earcups',
      'Detachable Oxygen-Free Copper Cable with 6.35mm Adapter',
      'Velour Breathable Ear Pads'
    ],
    stockStatus: 'In Stock',
    stockCount: 15,
    variants: {
      type: 'Cable Type',
      options: [
        { id: 'v1', name: 'Standard 3.5mm + 6.35mm', value: 'Standard Cable' },
        { id: 'v2', name: 'Balanced 4.4mm Pentaconn', value: 'Balanced Cable' }
      ]
    },
    images: [
      headphonesImg,
      'https://images.unsplash.com/photo-1546435770-a3e426bf472b?auto=format&fit=crop&w=800&q=80'
    ],
    image: headphonesImg,
    inStock: true
  },

  // 14. Additional Laptop
  {
    id: 'prod_laptop_03',
    sku: 'LAP-RAZER-BLADE',
    name: 'RazerTech Stealth 15 Gaming Laptop',
    brand: 'RazerTech',
    category: 'Computers & Laptops',
    subCategory: 'Laptops',
    price: 2199.00,
    originalPrice: 2499.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 58,
    description: 'Anodized aluminum CNC gaming powerhouse featuring QHD 240Hz display, RTX 4070 GPU, and per-key Chroma RGB lighting.',
    features: [
      '15.6" QHD 240Hz G-Sync IPS Display',
      'Intel Core i9-14900HX & RTX 4070 8GB Graphics',
      'CNC Machined Aluminum Unibody Shell',
      'Per-Key Chroma RGB Backlit Keyboard'
    ],
    stockStatus: 'In Stock',
    stockCount: 8,
    variants: {
      type: 'GPU Options',
      options: [
        { id: 'v1', name: 'RTX 4070 8GB', value: 'RTX 4070' },
        { id: 'v2', name: 'RTX 4080 12GB', value: 'RTX 4080' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1603302576837-37561b2e2302?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 15. Additional Camera
  {
    id: 'prod_camera_03',
    sku: 'CAM-APEX-ACTION',
    name: 'Apex Action Pro 5K Waterproof Cam',
    brand: 'Apex',
    category: 'Cameras & Optics',
    subCategory: 'Cameras',
    price: 349.00,
    originalPrice: 399.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 145,
    description: 'Indestructible 5.3K 60fps action camera with dual color screens, horizon levelling stabilization, and 10-meter waterproof casing.',
    features: [
      '5.3K at 60fps & 4K at 120fps Slow-Mo Video',
      'HyperSmooth 6.0 Stabilization with 360-degree Horizon Lock',
      'Waterproof up to 10m (33ft) Without Housing',
      'Front Live Preview Display + Rear Touch Screen'
    ],
    stockStatus: 'In Stock',
    stockCount: 29,
    variants: {
      type: 'Bundle',
      options: [
        { id: 'v1', name: 'Base Kit', value: 'Base Kit' },
        { id: 'v2', name: 'Adventure Kit (Dual Batteries + Grip)', value: 'Adventure Kit' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 16. Additional Keyboard
  {
    id: 'prod_keyboard_03',
    sku: 'KB-VOLT-MINI',
    name: 'Volt Spark 60% RGB Compact Mechanical Keyboard',
    brand: 'Volt',
    category: 'Keyboards & Mice',
    subCategory: 'Keyboards',
    price: 89.00,
    originalPrice: 109.00,
    currency: 'USD',
    rating: 4.6,
    reviewCount: 160,
    description: 'Compact 60% mechanical gaming keyboard with double-shot PBT keycaps, detachable Type-C braided cable, and vibrant RGB lighting.',
    features: [
      'Ultra-Compact 60% Space-Saving Footprint',
      'Double-Shot Shine-Through PBT Keycaps',
      'Hot-Swappable Switches with Lubricated Stabilizers',
      'Per-Key Custom RGB Backlighting'
    ],
    stockStatus: 'In Stock',
    stockCount: 41,
    variants: {
      type: 'Switch Type',
      options: [
        { id: 'v1', name: 'Linear Red', value: 'Linear Red' },
        { id: 'v2', name: 'Speed Silver', value: 'Speed Silver' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
      keyboardImg
    ],
    image: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFlashSale: true
  },

  // 17. Additional Mouse
  {
    id: 'prod_mouse_03',
    sku: 'MSE-VISION-VERT',
    name: 'VisionCraft Vertical Ergonomic Wireless Mouse',
    brand: 'VisionCraft',
    category: 'Keyboards & Mice',
    subCategory: 'Mouse',
    price: 69.00,
    originalPrice: 89.00,
    currency: 'USD',
    rating: 4.5,
    reviewCount: 98,
    description: 'Promotes a natural handshake wrist posture at 57 degrees to reduce muscular strain and forearm pressure during long work hours.',
    features: [
      '57-Degree Natural Handshake Ergonomic Position',
      '4,000 DPI High-Precision Optical Tracking',
      'Whisper-Quiet Silent Switch Buttons',
      'Dual Connection via 2.4GHz USB Receiver or Bluetooth'
    ],
    stockStatus: 'In Stock',
    stockCount: 37,
    variants: {
      type: 'Hand Orientation',
      options: [
        { id: 'v1', name: 'Right Handed', value: 'Right Handed' },
        { id: 'v2', name: 'Left Handed', value: 'Left Handed' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 18. Additional Smartwatch
  {
    id: 'prod_smartwatch_03',
    sku: 'WR-LUM-ELEGANCE',
    name: 'Luminary Luxe AMOLED Classic Smartwatch',
    brand: 'Luminary',
    category: 'Wearables & Smartwatches',
    subCategory: 'Smartwatches',
    price: 219.00,
    originalPrice: 259.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 67,
    description: 'Classic timepiece aesthetic with stainless steel case, genuine Italian leather band, high-density 1.4" AMOLED dial, and Bluetooth call support.',
    features: [
      '1.43" 466x466 HD AMOLED Touch Dial with Curved Glass',
      'Stainless Steel 316L Body & Quick-Release Italian Leather Strap',
      'Bluetooth HD Phone Calling with Noise Cancelling Mic',
      'Comprehensive Health Suite: Blood Oxygen, Sleep & Stress'
    ],
    stockStatus: 'In Stock',
    stockCount: 19,
    variants: {
      type: 'Strap Color',
      options: [
        { id: 'v1', name: 'Cognac Brown Leather', value: 'Cognac Leather' },
        { id: 'v2', name: 'Midnight Black Leather', value: 'Black Leather' }
      ]
    },
    images: [
      smartwatchImg,
      'https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?auto=format&fit=crop&w=800&q=80'
    ],
    image: smartwatchImg,
    inStock: true
  },

  // 19. Additional Monitor
  {
    id: 'prod_monitor_03',
    sku: 'MON-APEX-ULTRAWIDE',
    name: 'Apex 34" Curved WQHD 165Hz Ultrawide Monitor',
    brand: 'Apex',
    category: 'Displays & Monitors',
    subCategory: 'Monitors',
    price: 499.00,
    originalPrice: 599.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 114,
    description: 'Immersive 34" 21:9 WQHD 1500R curved monitor delivering expanded screen real estate for multitasking, video editing, and immersive gaming.',
    features: [
      '34" 3440 x 1440 21:9 Ultrawide 1500R Curved Panel',
      '165Hz Refresh Rate & 1ms MPRT Response Time',
      'HDR 400 Support & 95% DCI-P3 Wide Color Gamut',
      'Picture-in-Picture & Picture-by-Picture Dual Input'
    ],
    stockStatus: 'In Stock',
    stockCount: 12,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Matte Black', value: 'Matte Black' },
        { id: 'v2', name: 'Silver Slate', value: 'Silver Slate' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1547119957-637f8679db1e?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 20. Additional Phone
  {
    id: 'prod_phone_03',
    sku: 'PH-VOLT-FOLD',
    name: 'Volt Horizon Fold OLED Flexible Phone',
    brand: 'Volt',
    category: 'Mobile & Accessories',
    subCategory: 'Phone',
    price: 1499.00,
    originalPrice: 1699.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 39,
    description: 'Futuristic folding smartphone with 7.8" internal fluid AMOLED display, armor aluminum hinge, and stylus Pen compatibility.',
    features: [
      '7.8" 120Hz LTPO Foldable Inner Display + 6.2" Outer Screen',
      'Zero-Gap Fluid Hinge mechanism tested for 400,000 folds',
      'Triple 50MP Camera System with Hasselblad Color Science',
      'Multi-window Split Tasking for up to 3 Active Apps'
    ],
    stockStatus: 'Low Stock',
    stockCount: 2,
    variants: {
      type: 'Storage',
      options: [
        { id: 'v1', name: '512GB / 16GB RAM', value: '512GB' },
        { id: 'v2', name: '1TB / 16GB RAM', value: '1TB' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 21. Additional Speaker
  {
    id: 'prod_speaker_03',
    sku: 'SPK-SWIFT-MINI',
    name: 'Swift Pocket Wireless Waterproof Speaker',
    brand: 'Swift',
    category: 'Audio & Electronics',
    subCategory: 'Speaker',
    price: 49.00,
    originalPrice: 69.00,
    currency: 'USD',
    rating: 4.6,
    reviewCount: 190,
    description: 'Palm-sized Bluetooth 5.3 speaker with integrated carabiner loop, punchy bass, and 12-hour continuous battery life.',
    features: [
      'Ultra-Portable Palm Design with Integrated Carabiner Clip',
      'Full IP67 Waterproof and Dustproof Construction',
      '12 Hours Playtime per Charge via USB-C',
      'Stereo Pair Mode with Second Speaker'
    ],
    stockStatus: 'In Stock',
    stockCount: 75,
    variants: {
      type: 'Color',
      options: [
        { id: 'v1', name: 'Neon Red', value: 'Neon Red' },
        { id: 'v2', name: 'Ocean Cyan', value: 'Ocean Cyan' },
        { id: 'v3', name: 'Stealth Black', value: 'Stealth Black' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1545454675-3531b543be5d?auto=format&fit=crop&w=800&q=80',
    inStock: true,
    isFlashSale: true
  },

  // 22. Additional Microphone
  {
    id: 'prod_mic_03',
    sku: 'MIC-RAZER-LAVALIER',
    name: 'RazerTech Wireless Dual Lavalier Mic System',
    brand: 'RazerTech',
    category: 'Audio & Electronics',
    subCategory: 'Microphone',
    price: 139.00,
    originalPrice: 169.00,
    currency: 'USD',
    rating: 4.7,
    reviewCount: 83,
    description: 'Compact dual-channel wireless lapel mic set for mobile creators and interviews with 250m line-of-sight range and active environmental noise cancellation.',
    features: [
      'Dual Transmitters + Receiver with Touch Screen Case',
      '250m (820ft) Wireless Transmission Range',
      '14-Hour Internal Safety Audio Recording',
      'Compatible with iPhones, Androids, Cameras & Laptops'
    ],
    stockStatus: 'In Stock',
    stockCount: 24,
    variants: {
      type: 'Connector',
      options: [
        { id: 'v1', name: 'Universal USB-C / Lightning', value: 'Universal Kit' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 23. Additional SSD
  {
    id: 'prod_ssd_03',
    sku: 'SSD-AURA-HUB',
    name: 'Aura Thunderbolt 4 Docking Station with 4TB SSD',
    brand: 'Aura',
    category: 'Memory & Storage',
    subCategory: 'SSD',
    price: 399.00,
    originalPrice: 459.00,
    currency: 'USD',
    rating: 4.9,
    reviewCount: 42,
    description: 'All-in-one desktop workstation hub featuring built-in 4TB NVMe SSD storage, dual 4K HDMI ports, 2.5Gb Ethernet, and 96W Thunderbolt charging.',
    features: [
      'Integrated High-Speed 4TB NVMe SSD (Up to 3,000 MB/s)',
      '12-in-1 Connectivity: 3x TB4, 2x HDMI 2.1, 2.5G LAN, SD 4.0 Reader',
      '96W Power Delivery to Host Laptop',
      'Solid Aluminum Unibody Heat Dissipation'
    ],
    stockStatus: 'In Stock',
    stockCount: 9,
    variants: {
      type: 'SSD Capacity',
      options: [
        { id: 'v1', name: '2TB Internal SSD', value: '2TB' },
        { id: 'v2', name: '4TB Internal SSD', value: '4TB' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1544652478-6653e09f18a2?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?auto=format&fit=crop&w=800&q=80',
    inStock: true
  },

  // 24. Additional Gaming Chair
  {
    id: 'prod_chair_03',
    sku: 'CHR-RAZER-CHROMA',
    name: 'RazerTech Enki Pro RGB Ergonomic Gaming Seat',
    brand: 'RazerTech',
    category: 'Gaming & Furniture',
    subCategory: 'Gaming Chair',
    price: 599.00,
    originalPrice: 699.00,
    currency: 'USD',
    rating: 4.8,
    reviewCount: 51,
    description: 'Ultimate luxury gaming seat featuring Alcantara premium upholstery, dual-textured carbon fiber finish, and Chroma RGB emblem backlight.',
    features: [
      'Premium Alcantara & Sustainable EPU Synthetic Leather',
      'Extended 110-degree Shoulder Arches & 21" Ultrawide Seat Base',
      'Integrated Lumbar Arch & Reactive Seat Tilt Mechanism',
      'Wireless Chroma RGB Backlit Head Crest'
    ],
    stockStatus: 'In Stock',
    stockCount: 7,
    variants: {
      type: 'Upholstery',
      options: [
        { id: 'v1', name: 'Alcantara + Carbon Black', value: 'Carbon Black' }
      ]
    },
    images: [
      'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80',
      'https://images.unsplash.com/photo-1598300042247-d088f8ab3a91?auto=format&fit=crop&w=800&q=80'
    ],
    image: 'https://images.unsplash.com/photo-1580481072645-022f9a6d83d0?auto=format&fit=crop&w=800&q=80',
    inStock: true
  }
];
