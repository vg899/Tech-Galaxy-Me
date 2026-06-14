/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product } from './types';

export const CATEGORIES = [
  { id: 'all', name: 'All Store' },
  { id: 'Electronics', name: 'Electronics' },
  { id: 'Fashion', name: 'Fashion' },
  { id: 'Home & Kitchen', name: 'Home & Kitchen' },
  { id: 'Beauty', name: 'Beauty' },
  { id: 'Gadgets', name: 'Gadgets' },
  { id: 'Accessories', name: 'Accessories' }
];

export const PRODUCTS: Product[] = [
  // ELECTRONICS
  {
    id: 'elec-1',
    name: 'Acoustic Pro Max ANC Headphones',
    description: 'Immerse yourself in cinematic sound with active noise suppression, spatial audio, and an ultra-comfortable memory foam headband designed for 40 hours of endless playback.',
    price: 14999,
    discountPrice: 8990,
    rating: 4.8,
    reviewsCount: 142,
    images: [
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1484704849700-f032a568e944?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Electronics',
    tags: ['Best Seller', 'ANC', 'Wireless'],
    stock: 25,
    isBestSeller: true,
    isFeatured: true,
    specifications: {
      'Audio Driver': '40mm Custom Dynamic',
      'Connectivity': 'Bluetooth 5.3 & AUX 3.5mm',
      'Battery Life': 'Up to 40 Hours (ANC On)',
      'Charging Time': '1.5 Hours (USB-C)',
      'Noise Cancelling': 'Hybrid Active Noise Cancellation (ANC)'
    }
  },
  {
    id: 'elec-2',
    name: 'StellarWatch Neo Smartwatch',
    description: 'Track your health, receive push alerts, and customize your AMOLED display. Includes premium leather strap and 100+ active sports tracking modes.',
    price: 6999,
    discountPrice: 3499,
    rating: 4.5,
    reviewsCount: 88,
    images: [
      'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Electronics',
    tags: ['AMOLED', 'Fitness', 'Waterproof'],
    stock: 15,
    isTrending: true,
    specifications: {
      'Display': '1.78" AMOLED Retina Touchscreen',
      'Waterproof Rating': 'IP68 Swimproof',
      'Health Metrics': 'Heart Rate, SpO2, Sleep Tracking',
      'Battery Life': 'Up to 9 Days Normal Use'
    }
  },

  // FASHION
  {
    id: 'fash-1',
    name: 'Heritage Denim Trucker Jacket',
    description: 'Handcrafted denim woven with premium ringspun heavy cotton. Perfect faded wash design with customized silver-matte vintage buttons.',
    price: 4999,
    discountPrice: 2499,
    rating: 4.6,
    reviewsCount: 64,
    images: [
      'https://images.unsplash.com/photo-1576995853123-5a10305d93c0?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Fashion',
    tags: ['Denim', 'Winter Wear', 'Premium Wash'],
    stock: 40,
    isNew: true,
    specifications: {
      'Material': '100% Sustainable Organic Cotton Denim',
      'Weight': '12.5 oz Medium Weight',
      'Fit': 'Regular European Fit',
      'Care Instructions': 'Cold Wash inside-out'
    }
  },
  {
    id: 'fash-2',
    name: 'Aerolite Premium Sports Sneakers',
    description: 'Run through clouds. Engineered breathable prime-mesh surface, dual-density carbon grip outsole, and impact energetic shock absorbers.',
    price: 7999,
    discountPrice: 3999,
    rating: 4.7,
    reviewsCount: 110,
    images: [
      'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1608231387042-66d1773070a5?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Fashion',
    tags: ['Ultra Comfort', 'Sports', 'Breathable'],
    stock: 8,
    isTrending: true,
    isRecommended: true,
    specifications: {
      'Insole': 'Ortholite High Rebound Cushioning',
      'Outsole': 'Carbonized Non-slip Rubber Grid',
      'Drop': '8mm Heel-to-toe drop',
      'Weight': '240g (Size UK-8)'
    }
  },

  // HOME & KITCHEN
  {
    id: 'home-1',
    name: 'Nordic Glass Infuser Teapot',
    description: 'Borosilicate clear glass teapot featuring a fine micro-slit food grade stainless steel infuser for blooming flower and loose leaf teas.',
    price: 2499,
    discountPrice: 1299,
    rating: 4.9,
    reviewsCount: 204,
    images: [
      'https://images.unsplash.com/photo-1576092768241-dec231879fc3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1594631252845-29fc4589947e?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Home & Kitchen',
    tags: ['Borosilicate Glass', 'Heat Resistant', 'Nordic'],
    stock: 12,
    isFeatured: true,
    specifications: {
      'Capacity': '800ml (Approx 3-4 Cups)',
      'Material': 'High-Expansion Borosilicate Glass (Range -20°C to 150°C)',
      'Infuser': '304 Removable Stainless Steel Infuser'
    }
  },
  {
    id: 'home-2',
    name: 'AuraSmart LED Humidifier',
    description: 'Combine natural essential oils with beautiful ambient fire simulation mist. Purifies and hydrates room atmospheres silently for sound-sleep.',
    price: 3499,
    discountPrice: 1890,
    rating: 4.4,
    reviewsCount: 75,
    images: [
      'https://images.unsplash.com/photo-1602928321679-560bb453f190?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519183071298-a2962feb14f4?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Home & Kitchen',
    tags: ['Flame Flame', 'Ultrasonic', 'Whisper Quiet'],
    stock: 18,
    isTrending: true,
    specifications: {
      'Water Tank': '300ml Auto-Off Safety Protection',
      'Mist Output': '35ml/hour Ultrasonic Mist',
      'Illumination': '7-Color Ambient Smart Sync'
    }
  },

  // BEAUTY
  {
    id: 'beau-1',
    name: 'HydraGlow Vitamin C Face Serum',
    description: 'Power-packed 15% Ethyl Ascorbic Acid serum with Hyaluronic Acid & Ferulic booster. Instantly brighten skin tone, combat redness and dullness.',
    price: 1499,
    discountPrice: 899,
    rating: 4.6,
    reviewsCount: 155,
    images: [
      'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Beauty',
    tags: ['Organic', 'Vitamin C', 'Dermatologist Tested'],
    stock: 50,
    isRecommended: true,
    specifications: {
      'Skin Compatibility': 'Suitable for All Skin Types',
      'Cruelty Free': 'Yes (PETA Certified)',
      'Volume': '30 ml Glass Pipette Bottle',
      'Key Activator': '15% Acid, 1% Ferulic Acid, Hyaluronic Matrix'
    }
  },
  {
    id: 'beau-2',
    name: 'Volcanic Clay Deep Cleansing Mask',
    description: 'Enriched pore-refiner mask with authentic volcanic mineral dust from Jeju Island. Absorbs toxic pollution, whiteheads, and oily debris.',
    price: 1199,
    discountPrice: 650,
    rating: 4.5,
    reviewsCount: 92,
    images: [
      'https://images.unsplash.com/photo-1567894192231-d22d9c1349be?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Beauty',
    tags: ['Volcanic Ash', 'Deep Detox', 'Anti-Acne'],
    stock: 45,
    isNew: true,
    specifications: {
      'Primary Compound': 'Natural Volcanic Ash & Kaolin Mud',
      'Dermatological Status': 'Paraben & Phthalate Free',
      'Usage Rate': ' zweimal weekly (2 times/week)',
      'Net Weight': '100g'
    }
  },

  // GADGETS
  {
    id: 'gadg-1',
    name: 'NebulaBeam Mini Full HD Projector',
    description: 'Unlock 150 inches of cinema right on your wall! Android App support built in, Netflix, YouTube, casting capability, and rich stereo drivers.',
    price: 24999,
    discountPrice: 12499,
    rating: 4.7,
    reviewsCount: 96,
    images: [
      'https://images.unsplash.com/photo-1535016120720-40c646be5580?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Gadgets',
    tags: ['Best Seller', 'Android OS', 'Portable Cinema'],
    stock: 14,
    isBestSeller: true,
    isFeatured: true,
    specifications: {
      'Projection Size': '30 to 150 inches Diagonal',
      'Brightness': '4500 Lumens Peak Contrast',
      'Operating System': 'Android TV OS 11',
      'Speakers': 'Dual 5W Dolby Cinema Surround'
    }
  },
  {
    id: 'gadg-2',
    name: 'MagSafe Slim Power Bank 10K',
    description: 'Snaps magnetically to back of device with 15W swift power generation. Sleek aircraft-grade aluminum construct, fits right in your back-pocket.',
    price: 3999,
    discountPrice: 2199,
    rating: 4.6,
    reviewsCount: 112,
    images: [
      'https://images.unsplash.com/photo-1609592424089-98e3bffe182e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622445262465-2481c4574875?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Gadgets',
    tags: ['MagSafe', 'Type-C PD', 'Ultra Thin'],
    stock: 30,
    isTrending: true,
    specifications: {
      'Capacity': '10,000 mAh High Density Lithium-Polymer',
      'Output Speed': '15W Wireless Magnetic / 20W Power Delivery USB-C',
      'Dimensions': '104 x 66 x 11 mm'
    }
  },

  // ACCESSORIES
  {
    id: 'acc-1',
    name: 'Classic Full-Grain Leather Wallet',
    description: 'Crafted from executive full-grain hand-buffed leather. RFID shields integrated, stores 10 cards and cash without bulky swelling.',
    price: 2999,
    discountPrice: 1499,
    rating: 4.8,
    reviewsCount: 130,
    images: [
      'https://images.unsplash.com/photo-1627123424574-724758594e93?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1588444839799-6686227d8e8b?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Accessories',
    tags: ['Leather', 'RFID Secure', 'Compact'],
    stock: 22,
    isRecommended: true,
    specifications: {
      'Material': '100% Genuine Vegetable-Tanned Leather',
      'Security': 'RFID Blocking Frequency Guard Active',
      'Slots': '8 Dedicated Card Slots, 2 Cash Dividers'
    }
  },
  {
    id: 'acc-2',
    name: 'Urban Nomad Anti-Theft Backpack',
    description: 'Designed for daily commuters and travelers. Integrated USB transit-charging hub, TSA secret padlocks, and water repellent heavy ballistic weave.',
    price: 5499,
    discountPrice: 2890,
    rating: 4.7,
    reviewsCount: 215,
    images: [
      'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1622560480605-d83c853bc5c3?w=800&auto=format&fit=crop&q=80'
    ],
    category: 'Accessories',
    tags: ['Waterproof', 'USB Charger Port', 'TSA Safe'],
    stock: 12,
    isFeatured: true,
    specifications: {
      'Laptops Compartment': 'Fits up to 16" MacBook Pro Safely',
      'Exterior Material': '1680D Ballistic Nylon Spillproof Base',
      'Volume Capacity': '28 Liters Expandable structure'
    }
  }
];

export const REVIEWS = [
  {
    id: 'rev-1',
    userName: 'Aarav Sharma',
    rating: 5,
    date: '2026-05-15',
    comment: 'Exceptional delivery speed to Lucknow! The Pro Max headphones sound jaw-droppingly crisp with amazing rumble base. Incredible job, Harshvardhan.',
    verified: true
  },
  {
    id: 'rev-2',
    userName: 'Priyanka Patel',
    rating: 5,
    date: '2026-05-24',
    comment: 'The AuraSmart Humidifier is gorgeous on my bedside table, mist output looks literally like soft flame. Tech Galaxy Me is fully reliable.',
    verified: true
  },
  {
    id: 'rev-3',
    userName: 'Vikram Mishra',
    rating: 4,
    date: '2026-06-01',
    comment: 'Best quality leather wallets. Snug fit for all my credit cards, RFID blocks perfectly. Highly recommend their dropshippping portal.',
    verified: true
  },
  {
    id: 'rev-4',
    userName: 'Neha Tiwari',
    rating: 5,
    date: '2026-06-10',
    comment: 'Extremely polite customer support via WhatsApp. Recommended product choices was very helpful, shipment to Noida arrived under 3 days.',
    verified: true
  }
];
