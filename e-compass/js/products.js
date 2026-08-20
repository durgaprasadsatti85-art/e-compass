// E COMPASS Product & Store Catalog Data

const STORE_CONFIG = {
  currency: '$',
  currencyCode: 'USD',
  freeShippingThreshold: 50.00,
  standardShippingFee: 5.99,
  expressShippingFee: 14.99,
  taxRate: 0.08, // 8% sales tax
  promoCodes: {
    'NAVIGATE10': { discount: 0.10, type: 'percent', label: '10% Off Your Entire Order' },
    'COMPASS20': { discount: 0.20, type: 'percent', label: '20% Special Explorer Discount' },
    'FREESHIP': { discount: 'free_shipping', type: 'shipping', label: 'Free Express Shipping' },
    'GOLD5': { discount: 5.00, type: 'fixed', label: '$5.00 Off Instant Savings' }
  }
};

const CATEGORIES = [
  {
    id: 'lensatic',
    name: 'Lensatic Compass',
    tagline: 'Military-Grade Sighting & Prismatic Precision',
    icon: 'fa-crosshairs',
    image: 'assets/images/lensatic_compass.jpg',
    count: 4,
    description: 'Engineered for high accuracy azimuth bearing reading and tactical field operations with luminous dials and sighting optics.'
  },
  {
    id: 'pocket',
    name: 'Pocket Compass',
    tagline: 'Classic Brass & Heirloom Pocket Keepsakes',
    icon: 'fa-compact-disc',
    image: 'assets/images/pocket_compass.jpg',
    count: 5,
    description: 'Timeless vintage pocket watch style compasses crafted in solid antique brass with lanyards and protective engraved lidded cases.'
  },
  {
    id: 'marine',
    name: 'Marine Compass',
    tagline: 'Gimbaled Maritime & High-Seas Navigation',
    icon: 'fa-anchor',
    image: 'assets/images/marine_compass.jpg',
    count: 3,
    description: 'Heavy-duty nautical gimbaled compasses designed to remain horizontal in turbulent oceans with illuminated viewing domes.'
  },
  {
    id: 'hiking',
    name: 'Hiking Compass',
    tagline: 'Lightweight Baseplate & Orienteering Gear',
    icon: 'fa-mountain',
    image: 'assets/images/hiking_compass.jpg',
    count: 4,
    description: 'Crystal-clear acrylic baseplate compasses with declination scale, map rulers, magnifying lenses, and glow-in-the-dark pointers.'
  },
  {
    id: 'digital',
    name: 'Digital Compass',
    tagline: 'Tactical GPS, Altimeter & Barometer Sensors',
    icon: 'fa-microchip',
    image: 'assets/images/lensatic_compass.jpg',
    count: 3,
    description: 'State-of-the-art electronic compasses with multi-sensor telemetry, backlit LCD displays, and waypoint memory.'
  },
  {
    id: 'accessories',
    name: 'Compass Accessories',
    tagline: 'Leather Pouches, Brass Lanyards & Care Kits',
    icon: 'fa-gem',
    image: 'assets/images/antique_brass_compass.jpg',
    count: 4,
    description: 'Handcrafted full-grain leather protective pouches, solid brass chains, clinometers, and navigational maintenance equipment.'
  }
];

const PRODUCTS = [
  {
    id: 'p-1',
    name: 'Antique Brass Compass',
    slug: 'antique-brass-compass',
    category: 'pocket',
    categoryName: 'Pocket Compass',
    price: 29.99,
    originalPrice: 39.99,
    rating: 4.9,
    reviewsCount: 148,
    badge: 'Best Seller',
    badgeType: 'gold',
    inStock: true,
    stockCount: 18,
    sku: 'EC-ANT-001',
    image: 'assets/images/antique_brass_compass.jpg',
    gallery: [
      'assets/images/antique_brass_compass.jpg',
      'assets/images/hero_compass.jpg',
      'assets/images/pocket_compass.jpg'
    ],
    shortDescription: 'Handcrafted vintage solid brass pocket compass with ornate lid engraving, luminous 360° dial, and heirloom-quality antique finish.',
    description: 'The Antique Brass Compass by E COMPASS is an authentic tribute to 19th-century maritime exploration. Forged from solid aged brass with detailed floral scrollwork engraving on the exterior lid, this compass features a jeweler-grade jeweled pivot bearing that allows the magnetized needle to settle swiftly and accurately. The dial is coated with non-radioactive photoluminescent pigments for effortless night navigation.',
    features: [
      'Solid heavy brass casing with distressed antique patina finish',
      'Jeweled needle pivot bearing for smooth, frictionless needle movement',
      'Luminous dial glow that charges quickly under sunlight or flashlight',
      'Fingertip push-button opening mechanism with spring-assisted lid',
      'Engraved rose compass markings with 360-degree azimuth markings'
    ],
    specs: {
      'Material': 'Solid Polished Brass & Acrylic Lens',
      'Diameter': '50 mm (1.97 in)',
      'Thickness': '16 mm (0.63 in)',
      'Weight': '85 g (3.0 oz)',
      'Damping': 'Air Damped with Jeweled Bearing',
      'Luminescence': 'Photoluminescent Dial Accents'
    }
  },
  {
    id: 'p-2',
    name: 'Professional Lensatic Compass',
    slug: 'professional-lensatic-compass',
    category: 'lensatic',
    categoryName: 'Lensatic Compass',
    price: 49.99,
    originalPrice: 64.99,
    rating: 5.0,
    reviewsCount: 232,
    badge: 'Military Grade',
    badgeType: 'green',
    inStock: true,
    stockCount: 24,
    sku: 'EC-LEN-002',
    image: 'assets/images/lensatic_compass.jpg',
    gallery: [
      'assets/images/lensatic_compass.jpg',
      'assets/images/hero_compass.jpg',
      'assets/images/hiking_compass.jpg'
    ],
    shortDescription: 'Heavy-duty military sighting lensatic compass with magnifying viewer, hairline reticle, and liquid-filled thermoresistant housing.',
    description: 'Built to demanding field specifications, the Professional Lensatic Compass delivers unmatched bearing accuracy down to within 1 degree. Featuring a precision sighting lens, hairline sighting slot, rotating bezel ring with 6400 MIL and 360-degree graduations, and a robust die-cast aluminum/brass housing. Fully waterproof and shockproof for survivalists, military operators, and backcountry leaders.',
    features: [
      'Prismatic optical sighting lens with adjustable diopter focus',
      'Thermo-resistant liquid damping capsule prevents bubble formation',
      'Luminous dial and sighting dots for night tactical operations',
      'Integrated centimeter scale and 1:25,000 map measuring ruler',
      'Heavy-gauge thumb loop that doubles as a sighting bracket'
    ],
    specs: {
      'Material': 'Cast Aluminum & Brass Components',
      'Dimensions': '75 x 58 x 28 mm (Closed)',
      'Weight': '175 g (6.17 oz)',
      'Accuracy': '±0.5° Sighting Bearing',
      'Operating Temp': '-30°C to +60°C (-22°F to +140°F)',
      'Waterproof': 'Submersible to 1m (IPX7 Rated)'
    }
  },
  {
    id: 'p-3',
    name: 'Waterproof Hiking Compass',
    slug: 'waterproof-hiking-compass',
    category: 'hiking',
    categoryName: 'Hiking Compass',
    price: 19.99,
    originalPrice: 24.99,
    rating: 4.8,
    reviewsCount: 95,
    badge: 'Popular',
    badgeType: 'blue',
    inStock: true,
    stockCount: 42,
    sku: 'EC-HIK-003',
    image: 'assets/images/hiking_compass.jpg',
    gallery: [
      'assets/images/hiking_compass.jpg',
      'assets/images/lensatic_compass.jpg',
      'assets/images/pocket_compass.jpg'
    ],
    shortDescription: 'Transparent orienteering baseplate compass with declination correction, map magnifier, neon indicator needle, and lanyard.',
    description: 'The ultimate trail companion for trekkers, mountaineers, and orienteering runners. The crystal-clear acrylic baseplate rests flat on topographic maps with 1:24,000, 1:25,000, and 1:50,000 scales. Features an integrated magnifying lens for examining fine map contour details, adjustable declination scale, and high-visibility neon needle with liquid damping for quick needle settling.',
    features: [
      'High-clarity scratch-resistant optical acrylic baseplate',
      'Integrated magnifying lens (3x power) for topographic map inspection',
      'Adjustable magnetic declination compensation scale',
      'Luminescent orienting bezel and glowing needle points',
      'Detachable break-away neon neck lanyard with scale markings'
    ],
    specs: {
      'Material': 'Optical Acrylic & Liquid Damped Capsule',
      'Dimensions': '125 x 60 x 14 mm',
      'Weight': '48 g (1.69 oz)',
      'Scales': '1:24k, 1:25k, 1:50k, mm & inches',
      'Waterproof': '100% Waterproof & Floats with Lanyard'
    }
  },
  {
    id: 'p-4',
    name: 'Pocket Compass with Keychain',
    slug: 'pocket-compass-with-keychain',
    category: 'pocket',
    categoryName: 'Pocket Compass',
    price: 14.99,
    originalPrice: 19.99,
    rating: 4.7,
    reviewsCount: 88,
    badge: 'Sale 25% Off',
    badgeType: 'red',
    inStock: true,
    stockCount: 30,
    sku: 'EC-POC-004',
    image: 'assets/images/pocket_compass.jpg',
    gallery: [
      'assets/images/pocket_compass.jpg',
      'assets/images/antique_brass_compass.jpg',
      'assets/images/hero_compass.jpg'
    ],
    shortDescription: 'Compact solid brass pocket compass equipped with braided chain, locking carabiner clip, and luminous vintage rose dial.',
    description: 'Designed for everyday carry (EDC), the Pocket Compass with Keychain blends authentic nautical vintage style with modern everyday portability. Attach it directly to your backpack, belt loop, or key ring. The protective flip cover prevents scratches to the glass lens, and the luminous dial glows brightly in the dark after exposure to ambient light.',
    features: [
      'Compact 48mm pocket watch profile with secure clip latch',
      'Heavy-duty braided brass chain with spring-loaded carabiner clip',
      'High-grade magnetic needle with fast settling response',
      '360-degree directional dial with vintage copper detailing',
      'Great gift idea for scouts, hikers, sailors, and collectors'
    ],
    specs: {
      'Material': 'Polished Brass & Mineral Glass',
      'Diameter': '48 mm',
      'Chain Length': '120 mm with Carabiner',
      'Weight': '62 g (2.18 oz)',
      'Luminescence': 'Phosphorescent Green Dial Markers'
    }
  },
  {
    id: 'p-5',
    name: 'Marine Navigation Compass',
    slug: 'marine-navigation-compass',
    category: 'marine',
    categoryName: 'Marine Compass',
    price: 59.99,
    originalPrice: 79.99,
    rating: 4.9,
    reviewsCount: 112,
    badge: 'Nautical Grade',
    badgeType: 'gold',
    inStock: true,
    stockCount: 12,
    sku: 'EC-MAR-005',
    image: 'assets/images/marine_compass.jpg',
    gallery: [
      'assets/images/marine_compass.jpg',
      'assets/images/hero_compass.jpg',
      'assets/images/lensatic_compass.jpg'
    ],
    shortDescription: 'Heavy-duty marine boat gimbaled compass with illuminated dome, brass pivot bracket, and anti-vibration damping for rough seas.',
    description: 'Engineered specifically for yachts, fishing vessels, kayaks, and marine cruisers. The Marine Navigation Compass features an internal gimbal system that stays completely horizontal regardless of boat pitch and roll. The illuminated dome ensures clear reading during nocturnal ocean crossings and fog conditions, while the solid brass mounting bracket offers versatile dashboard or bulkhead mounting.',
    features: [
      'Full 360-degree internal gimbal stabilization mechanism',
      '12V LED Night Illumination for crisp twilight & night voyages',
      'Heavy marine-grade corrosion-proof brass and alloy mounting bracket',
      'Anti-vibration liquid damping capsule resists harsh engine resonance',
      'Dual lubber lines for precise heading reading from multiple angles'
    ],
    specs: {
      'Material': 'Marine Brass & UV-Stabilized Acrylic Dome',
      'Dimensions': '130 x 115 x 90 mm',
      'Weight': '420 g (14.8 oz)',
      'Illumination': 'Red/Warm Night LED (12V Input)',
      'Operating Angle': 'Tilt up to 45° without locking'
    }
  },
  {
    id: 'p-6',
    name: 'Tactical Digital GPS-Compass',
    slug: 'tactical-digital-gps-compass',
    category: 'digital',
    categoryName: 'Digital Compass',
    price: 89.99,
    originalPrice: 109.99,
    rating: 4.9,
    reviewsCount: 76,
    badge: 'High-Tech',
    badgeType: 'blue',
    inStock: true,
    stockCount: 15,
    sku: 'EC-DIG-006',
    image: 'assets/images/lensatic_compass.jpg',
    gallery: [
      'assets/images/lensatic_compass.jpg',
      'assets/images/hiking_compass.jpg',
      'assets/images/hero_compass.jpg'
    ],
    shortDescription: 'Multi-sensor tactical digital compass with electronic azimuth, barometric altimeter, weather forecast, and waypoint memory.',
    description: 'The pinnacle of modern wilderness navigation technology. The Tactical Digital Compass combines an electronic 3-axis magnetometer with a high-precision barometric altimeter, digital thermometer, and real-time weather trend predictor. Its high-contrast amber backlit LCD screen is readable in direct blazing sun or pitch black darkness.',
    features: [
      '3-Axis electronic magnetometer with 1° digital resolution',
      'Digital barometric altimeter with altitude history tracking',
      'Backlit high-contrast LCD with night-vision friendly backlight',
      'Weather forecasting trend graph with air pressure sensor',
      'Rechargeable USB-C lithium battery with 45-day standby mode'
    ],
    specs: {
      'Material': 'Reinforced Polycarbonate & Rubber Armor',
      'Battery Life': 'Up to 120 Hours Continuous Sensor Use',
      'Waterproof': 'IPX8 (Submersible up to 2 meters)',
      'Weight': '95 g',
      'Sensors': 'Electronic Compass, Altimeter, Barometer, Temp'
    }
  },
  {
    id: 'p-7',
    name: 'Masterpiece Gimbaled Nautical Compass',
    slug: 'masterpiece-gimbaled-compass',
    category: 'marine',
    categoryName: 'Marine Compass',
    price: 119.99,
    originalPrice: 149.99,
    rating: 5.0,
    reviewsCount: 64,
    badge: 'Collector Edition',
    badgeType: 'gold',
    inStock: true,
    stockCount: 8,
    sku: 'EC-COL-007',
    image: 'assets/images/hero_compass.jpg',
    gallery: [
      'assets/images/hero_compass.jpg',
      'assets/images/marine_compass.jpg',
      'assets/images/antique_brass_compass.jpg'
    ],
    shortDescription: 'Museum-grade solid brass maritime compass presented in a handcrafted polished mahogany presentation box with brass inlays.',
    description: 'An extraordinary centerpiece for maritime captains, navigators, and fine craft enthusiasts. This museum-quality compass is suspended inside dual concentric brass gimbal rings, ensuring flawless equilibrium. Nestled in a rich, hand-polished mahogany box featuring brass corner brackets and an authentic anchor inlay plaque.',
    features: [
      'Solid polished jeweler brass gimbal mechanism and casing',
      'Handcrafted natural mahogany presentation box with brass corner protectors',
      'Fine copper-engraved compass card with 16 wind compass points',
      'Individually numbered certificate of navigational authenticity',
      'Dual side lock pins to fix the compass for transit and display'
    ],
    specs: {
      'Material': 'Solid Brass & Polished Hardwood Mahogany',
      'Box Dimensions': '140 x 140 x 95 mm',
      'Total Weight': '850 g (1.87 lbs)',
      'Compass Diameter': '85 mm dial',
      'Finish': 'Triple Mirror Hand-Polished Brass'
    }
  },
  {
    id: 'p-8',
    name: 'Vintage Sundial & Compass Combo',
    slug: 'vintage-sundial-compass-combo',
    category: 'accessories',
    categoryName: 'Compass Accessories',
    price: 34.99,
    originalPrice: 44.99,
    rating: 4.8,
    reviewsCount: 82,
    badge: 'Handcrafted',
    badgeType: 'gold',
    inStock: true,
    stockCount: 20,
    sku: 'EC-SUN-008',
    image: 'assets/images/antique_brass_compass.jpg',
    gallery: [
      'assets/images/antique_brass_compass.jpg',
      'assets/images/pocket_compass.jpg',
      'assets/images/hero_compass.jpg'
    ],
    shortDescription: 'Dual-function antique brass magnetic compass with collapsible folding gnomon sundial arm and spirit bubble leveling legs.',
    description: 'A timeless scientific instrument combining solar timekeeping with magnetic navigation. Unfold the hinged brass gnomon arm to determine exact solar local time, calibrated against the internal magnetic compass. Three adjustable screw legs and a miniature glass spirit bubble level guarantee flawless orientation on any surface.',
    features: [
      'Folding curved latitude arc calibrated from 0° to 90°',
      'Collapsible brass gnomon sundial arm with Roman numeral hour track',
      'Three adjustable knurled leveling screw legs with built-in bubble level',
      'Magnetic needle locking arm to protect jewel bearing during transit',
      'Includes embossed genuine leather carrying pouch with belt loop'
    ],
    specs: {
      'Material': 'Aged Antiqued Brass & Bubble Level',
      'Diameter': '75 mm (2.95 in)',
      'Weight': '210 g (7.4 oz)',
      'Functions': 'Solar Timekeeping & Magnetic Azimuth Bearing',
      'Pouch': 'Genuine Brown Saddle Leather Included'
    }
  },
  {
    id: 'p-9',
    name: 'Explorer Leather Case & Brass Lanyard Kit',
    slug: 'explorer-leather-case-brass-lanyard-kit',
    category: 'accessories',
    categoryName: 'Compass Accessories',
    price: 16.99,
    originalPrice: 22.99,
    rating: 4.9,
    reviewsCount: 118,
    badge: 'Essential Add-on',
    badgeType: 'blue',
    inStock: true,
    stockCount: 50,
    sku: 'EC-ACC-009',
    image: 'assets/images/pocket_compass.jpg',
    gallery: [
      'assets/images/pocket_compass.jpg',
      'assets/images/antique_brass_compass.jpg',
      'assets/images/hiking_compass.jpg'
    ],
    shortDescription: 'Premium top-grain vegetable-tanned leather compass sheath with quick-snap closure, braided brass chain, and microfiber lens cloth.',
    description: 'Safeguard your prized compass with our custom-molded saddle leather sheath. Hand-stitched with waxed polyester thread and outfitted with a brass snap clasp, this kit also includes a 14-inch heavy braided brass lanyard and a specialized optical microfiber cleaning cloth for glass and acrylic crystals.',
    features: [
      'Handcrafted full-grain vegetable tanned crazy horse leather',
      'Heavy-duty antique brass snap button and reinforced 2-inch belt loop',
      '14-inch braided solid brass chain with swivel security clip',
      'Scratch-free optical microfiber cleaning cloth included',
      'Fits all E COMPASS pocket and antique models up to 55mm diameter'
    ],
    specs: {
      'Material': 'Full Grain Cowhide Leather & Solid Brass',
      'Fit Size': 'Compasses up to 55mm (2.2 in) diameter',
      'Weight': '65 g',
      'Color': 'Heritage Saddle Brown'
    }
  }
];

const BLOG_POSTS = [
  {
    id: 'blog-1',
    title: 'The Lost Art of Lensatic Navigation: Reading Azimuths in the Wild',
    author: 'Captain Alexander Reed',
    date: 'August 14, 2026',
    readTime: '6 min read',
    image: 'assets/images/lensatic_compass.jpg',
    category: 'Field Guide',
    excerpt: 'Master the military technique of sighting azimuths with a lensatic compass. Learn how the rear magnifying viewer and front hairline reticle create precision bearings across rugged terrain.'
  },
  {
    id: 'blog-2',
    title: 'True North vs. Magnetic North: Understanding Declination',
    author: 'Elena Rostova, Geodesist',
    date: 'July 29, 2026',
    readTime: '8 min read',
    image: 'assets/images/hiking_compass.jpg',
    category: 'Cartography',
    excerpt: 'Why your compass needle doesn’t point directly to the Geographic North Pole, and how to calibrate your baseplate declination screw so you never drift off course.'
  },
  {
    id: 'blog-3',
    title: 'The Maritime Heritage of Gimbaled Compasses on the High Seas',
    author: 'Marcus Vance, Yacht Master',
    date: 'July 10, 2026',
    readTime: '5 min read',
    image: 'assets/images/marine_compass.jpg',
    category: 'Maritime History',
    excerpt: 'How multi-axis gimbal rings revolutionized naval exploration in the Age of Sail, enabling vessels to navigate through turbulent storms with unwavering compass cards.'
  }
];

const REVIEWS_DATA = [
  {
    id: 'rev-1',
    productId: 'p-1',
    author: 'Jonathan Hayes',
    title: 'Heirloom quality craftsmanship!',
    rating: 5,
    date: 'August 12, 2026',
    verified: true,
    comment: 'The weight of the antique brass feels incredible in your palm. Needle settles almost instantly and the glowing dial is super helpful when reading stars at our campsite. Truly a masterpiece.'
  },
  {
    id: 'rev-2',
    productId: 'p-2',
    author: 'Major Dave K.',
    title: 'Authentic military precision',
    rating: 5,
    date: 'August 05, 2026',
    verified: true,
    comment: 'I have used military issue lensatics for 15 years. This E COMPASS model is on par with the best milspec units I have operated. Solid housing, accurate diopter lens, no fluid bubble.'
  },
  {
    id: 'rev-3',
    productId: 'p-3',
    author: 'Sarah Lin',
    title: 'Essential for Appalachian Trail trekking',
    rating: 5,
    date: 'July 28, 2026',
    verified: true,
    comment: 'Clear baseplate makes map reading so fast. The declination adjustment was easy to set and the built-in magnifying lens saved me several times when checking contour lines in the rain.'
  }
];

const FAQS = [
  {
    q: 'How do I care for and clean my antique brass compass?',
    a: 'Wipe your brass compass with a soft microfiber cloth. To maintain the vintage antiqued patina, avoid harsh chemical polishes. If you prefer a mirror shine, a small dab of specialized brass cream on exterior surfaces works wonders while keeping the glass crystal clean.'
  },
  {
    q: 'What is the difference between a Lensatic and Baseplate compass?',
    a: 'A Lensatic (or sighting) compass uses a magnifying prism and hairline wire for shooting precise long-distance bearings directly at landmarks. A Baseplate (or orienteering) compass has a transparent ruler base designed to be laid flat on topographic maps for route plotting.'
  },
  {
    q: 'How does the Free Shipping policy work?',
    a: 'All orders with a subtotal of $50.00 or greater automatically qualify for Free Standard Delivery worldwide. You can track your progress right in your shopping cart.'
  },
  {
    q: 'What is your return and warranty policy?',
    a: 'We offer a 30-day no-questions-asked money-back guarantee, along with an unconditional 2-year warranty against any magnetic or mechanical defects on all E COMPASS instruments.'
  }
];
