/**
 * seed.js — Demo data for PetMarket development/showcase
 *
 * Usage:
 *   cd server
 *   node scripts/seed.js
 *
 * Requirements:
 *   - MySQL running with pet_marketplace database
 *   - server/.env configured
 *
 * What it creates:
 *   - 2 demo sellers (auto-approved)
 *   - 1 demo buyer
 *   - 20 demo products across categories
 *   - 10 demo product reviews
 *
 * Safe to run multiple times — skips existing emails/products.
 */

require('dotenv').config({ path: require('path').join(__dirname, '../.env') });

const bcrypt = require('bcryptjs');
const db     = require('../config/db');

// ─── Demo Users ───────────────────────────────────────────────
const USERS = [
  {
    name: 'Sarah Chen',
    email: 'seller1@demo.com',
    password: 'Demo@1234',
    role: 'seller',
    shop_name: 'PawPerfect Boutique',
    shop_desc: 'Premium pet essentials for dogs and cats',
  },
  {
    name: 'Ahmed Mansouri',
    email: 'seller2@demo.com',
    password: 'Demo@1234',
    role: 'seller',
    shop_name: 'Nature\'s Paws',
    shop_desc: 'Natural and organic pet food and treats',
  },
  {
    name: 'Emma Wilson',
    email: 'buyer@demo.com',
    password: 'Demo@1234',
    role: 'buyer',
  },
];

// ─── Demo Products ────────────────────────────────────────────
// seller_index: 0 = seller1, 1 = seller2
const PRODUCTS = [
  {
    seller_index: 0, category_slug: 'dog-food', pet_type: 'dog',
    name: 'Premium Grain-Free Chicken Dog Food',
    description: 'High-protein, grain-free recipe made with real chicken as the first ingredient. Supports lean muscle mass and healthy digestion. No artificial preservatives.',
    price: 42.99, compare_price: 54.99, stock: 150, brand: 'PawPerfect',
    rating: 4.8, review_count: 42, sales_count: 180,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'dog-food', pet_type: 'dog',
    name: 'Organic Beef & Sweet Potato Dog Food',
    description: 'USDA-certified organic ingredients. No soy, corn, or wheat. Packed with antioxidants from sweet potato. Ideal for sensitive stomachs.',
    price: 56.00, compare_price: null, stock: 75, brand: 'Nature\'s Paws',
    rating: 4.6, review_count: 28, sales_count: 95,
    images: ['https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'cat-food', pet_type: 'cat',
    name: 'Wild-Caught Salmon Cat Food',
    description: 'Rich in Omega-3 fatty acids for a silky coat and healthy joints. No fillers, no by-products. Cats go wild for it.',
    price: 36.50, compare_price: 44.00, stock: 200, brand: 'PawPerfect',
    rating: 4.9, review_count: 67, sales_count: 320,
    images: ['https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'cat-food', pet_type: 'cat',
    name: 'Kitten Starter Pack — Wet Food Variety',
    description: 'Six different flavors to introduce kittens to balanced nutrition. DHA for brain development. No added sugar or salt.',
    price: 24.99, compare_price: null, stock: 60, brand: 'Nature\'s Paws',
    rating: 4.7, review_count: 19, sales_count: 55,
    images: ['https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'toys-play', pet_type: 'dog',
    name: 'Interactive Puzzle Feeder Ball',
    description: 'Slow-feed toy that makes dogs work for their meals. Adjustable difficulty, dishwasher safe. Great for mental stimulation.',
    price: 19.99, compare_price: 26.99, stock: 300, brand: 'PawPerfect',
    rating: 4.5, review_count: 88, sales_count: 410,
    images: ['https://images.unsplash.com/photo-1512939050373-26749e1a0af7?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'toys-play', pet_type: 'cat',
    name: 'Feather Wand Cat Toy Set (5 pieces)',
    description: 'Five interchangeable feather and crinkle attachments. Extendable wand 90–180cm. Encourages natural hunting instincts.',
    price: 12.50, compare_price: null, stock: 180, brand: 'Nature\'s Paws',
    rating: 4.3, review_count: 34, sales_count: 160,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'grooming', pet_type: 'dog',
    name: 'Oatmeal & Aloe Vera Dog Shampoo',
    description: 'Gentle, tearless formula. Soothes itchy skin with colloidal oatmeal and aloe vera. pH-balanced for dogs. No parabens.',
    price: 15.99, compare_price: 19.99, stock: 120, brand: 'PawPerfect',
    rating: 4.6, review_count: 52, sales_count: 230,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'grooming', pet_type: 'cat',
    name: 'Self-Cleaning Slicker Brush',
    description: 'Retractable stainless steel pins. One button cleans the brush instantly. Works on all coat lengths. Ergonomic anti-slip handle.',
    price: 22.00, compare_price: 28.00, stock: 95, brand: 'Nature\'s Paws',
    rating: 4.8, review_count: 73, sales_count: 290,
    images: ['https://images.unsplash.com/photo-1512939050373-26749e1a0af7?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'health-vet', pet_type: 'dog',
    name: 'Joint Support Chews for Senior Dogs',
    description: 'Glucosamine + Chondroitin + MSM formula. Soft chew, bacon flavor. 90-count supply. Supports mobility in senior dogs.',
    price: 34.99, compare_price: 42.00, stock: 85, brand: 'PawPerfect',
    rating: 4.7, review_count: 29, sales_count: 115,
    images: ['https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'health-vet', pet_type: 'cat',
    name: 'Cat Calming Drops — Natural Formula',
    description: 'Alcohol-free drops with valerian root, chamomile, and passionflower. Safe for daily use. Helps during travel, vet visits, loud events.',
    price: 18.00, compare_price: null, stock: 140, brand: 'Nature\'s Paws',
    rating: 4.4, review_count: 16, sales_count: 48,
    images: ['https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'beds-furniture', pet_type: 'dog',
    name: 'Orthopedic Memory Foam Dog Bed (L)',
    description: 'Medical-grade memory foam with waterproof liner. Machine-washable cover. 90×60cm. Ideal for large breeds or dogs with joint issues.',
    price: 79.99, compare_price: 99.99, stock: 40, brand: 'PawPerfect',
    rating: 4.9, review_count: 44, sales_count: 88,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'beds-furniture', pet_type: 'cat',
    name: 'Heated Cat Cave Bed',
    description: 'Self-warming hooded cave with plush sherpa interior. 50cm diameter. Machine washable. Cats love the enclosed, secure feeling.',
    price: 44.50, compare_price: 55.00, stock: 65, brand: 'Nature\'s Paws',
    rating: 4.6, review_count: 38, sales_count: 125,
    images: ['https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'bird-supplies', pet_type: 'bird',
    name: 'Premium Mixed Seed & Fruit Blend',
    description: 'Handcrafted blend of sunflower seeds, millet, dried papaya, and safflower. No artificial colors. Suitable for parakeets and cockatiels.',
    price: 11.99, compare_price: null, stock: 200, brand: 'PawPerfect',
    rating: 4.5, review_count: 22, sales_count: 76,
    images: ['https://images.unsplash.com/photo-1512939050373-26749e1a0af7?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'bird-supplies', pet_type: 'bird',
    name: 'Stainless Steel Swing and Perch Set',
    description: 'Two adjustable perches + rope swing + bell toy. Quick-mount clips. Safe stainless steel, no zinc or lead coatings.',
    price: 16.75, compare_price: 21.00, stock: 55, brand: 'Nature\'s Paws',
    rating: 4.3, review_count: 11, sales_count: 32,
    images: ['https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'fish-aquatic', pet_type: 'fish',
    name: 'Tropical Fish Flake Food — Natural Coloring',
    description: 'Enhances natural colors with astaxanthin and spirulina. Protein-rich with shrimp meal. For all tropical freshwater fish. 100g.',
    price: 9.50, compare_price: null, stock: 300, brand: 'PawPerfect',
    rating: 4.7, review_count: 55, sales_count: 290,
    images: ['https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'fish-aquatic', pet_type: 'fish',
    name: 'LED Aquarium Light — Full Spectrum 30cm',
    description: 'Clip-on design. 24-hour timer. Full spectrum + moonlight mode. Promotes plant growth. For tanks up to 40L.',
    price: 28.99, compare_price: 35.00, stock: 48, brand: 'Nature\'s Paws',
    rating: 4.4, review_count: 17, sales_count: 44,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'dog-food', pet_type: 'dog',
    name: 'Training Treats — Chicken & Blueberry',
    description: 'Small, low-calorie training treats. Only 3 calories each. Made with real chicken and wild blueberries. No artificial flavors. 200g.',
    price: 8.99, compare_price: 11.99, stock: 500, brand: 'PawPerfect',
    rating: 4.9, review_count: 101, sales_count: 650,
    images: ['https://images.unsplash.com/photo-1543852786-1cf6624b9987?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'cat-food', pet_type: 'cat',
    name: 'Freeze-Dried Raw Turkey Cat Treat',
    description: 'Single ingredient: free-range turkey. No additives, preservatives, or fillers. 100% protein. Great as a meal topper or standalone treat. 50g.',
    price: 14.00, compare_price: null, stock: 100, brand: 'Nature\'s Paws',
    rating: 4.8, review_count: 36, sales_count: 140,
    images: ['https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 0, category_slug: 'toys-play', pet_type: 'dog',
    name: 'Rope Chew Toy Multipack (4 pieces)',
    description: 'Natural cotton rope in four different shapes. Cleans teeth, massages gums. Colors-safe vegetable dyes. Great for teething puppies.',
    price: 17.99, compare_price: 22.99, stock: 220, brand: 'PawPerfect',
    rating: 4.4, review_count: 63, sales_count: 275,
    images: ['https://images.unsplash.com/photo-1512939050373-26749e1a0af7?auto=format&fit=crop&w=800&q=80'],
  },
  {
    seller_index: 1, category_slug: 'health-vet', pet_type: 'dog',
    name: 'Probiotic & Prebiotic Powder for Dogs',
    description: 'Supports gut microbiome balance. 5 billion CFU per serving. Tasteless — sprinkle on any food. 30-day supply.',
    price: 29.99, compare_price: 36.00, stock: 110, brand: 'Nature\'s Paws',
    rating: 4.6, review_count: 24, sales_count: 82,
    images: ['https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80'],
  },
];

// ─── Demo Reviews ─────────────────────────────────────────────
const REVIEW_TEXTS = [
  { rating: 5, comment: 'My dog absolutely loves this! He goes crazy every time I shake the bag.' },
  { rating: 5, comment: 'Great quality, arrived fast. Highly recommend to any pet owner.' },
  { rating: 4, comment: 'Very good product. My cat was a bit picky at first but now eats it daily.' },
  { rating: 5, comment: 'Best purchase I\'ve made for my pet. Will definitely order again.' },
  { rating: 4, comment: 'Good value for the quality. Noticeable improvement in coat shine.' },
  { rating: 5, comment: 'My vet recommended something similar and this fits the bill perfectly.' },
  { rating: 3, comment: 'Decent product, but the smell is a bit strong. Pet seems to like it though.' },
  { rating: 5, comment: 'Outstanding! My senior dog has been much more active since starting this.' },
  { rating: 4, comment: 'Good product, packaging could be better. Contents are excellent.' },
  { rating: 5, comment: 'Premium quality at a fair price. This is now a staple in my pet care routine.' },
];

// ─── Seed Function ────────────────────────────────────────────
async function seed() {
  console.log('🐾 Starting PetMarket demo seed...\n');

  const sellerIds = [];

  // Create users
  for (const u of USERS) {
    const [exists] = await db.execute('SELECT id FROM users WHERE email = ?', [u.email]);
    if (exists.length) {
      console.log(`⏭  User already exists: ${u.email}`);
      if (u.role === 'seller') sellerIds.push(exists[0].id);
      continue;
    }

    const hashed = await bcrypt.hash(u.password, 12);
    const [result] = await db.execute(
      'INSERT INTO users (name, email, password, role, is_approved, is_active) VALUES (?, ?, ?, ?, 1, 1)',
      [u.name, u.email, hashed, u.role]
    );
    const userId = result.insertId;
    console.log(`✅ Created ${u.role}: ${u.email} (id: ${userId})`);

    if (u.role === 'seller') {
      sellerIds.push(userId);
      await db.execute(
        'INSERT INTO seller_profiles (user_id, shop_name, shop_desc) VALUES (?, ?, ?)',
        [userId, u.shop_name, u.shop_desc]
      );
      console.log(`   └─ Shop: ${u.shop_name}`);
    }
  }

  if (sellerIds.length < 2) {
    console.error('❌ Could not find seller IDs. Aborting product seed.');
    process.exit(1);
  }

  // Load categories
  const [categories] = await db.execute('SELECT id, slug FROM categories');
  const catMap = Object.fromEntries(categories.map(c => [c.slug, c.id]));

  // Create products
  let productIds = [];
  for (const p of PRODUCTS) {
    const sellerId = sellerIds[p.seller_index];
    const categoryId = catMap[p.category_slug];

    if (!categoryId) {
      console.warn(`⚠  Category not found: ${p.category_slug}`);
      continue;
    }

    const [exists] = await db.execute(
      'SELECT id FROM products WHERE name = ? AND seller_id = ?',
      [p.name, sellerId]
    );
    if (exists.length) {
      console.log(`⏭  Product already exists: ${p.name}`);
      productIds.push(exists[0].id);
      continue;
    }

    const slug = p.name.toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');

    const [result] = await db.execute(
      `INSERT INTO products
       (seller_id, category_id, name, slug, description, price, compare_price, stock,
        brand, pet_type, rating, review_count, sales_count, is_featured, is_active)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`,
      [
        sellerId, categoryId, p.name, slug, p.description,
        p.price, p.compare_price || null, p.stock,
        p.brand, p.pet_type, p.rating, p.review_count, p.sales_count,
        p.sales_count > 200 ? 1 : 0,
      ]
    );
    const productId = result.insertId;
    productIds.push(productId);

    // Add primary image
    if (p.images?.[0]) {
      await db.execute(
        'INSERT INTO product_images (product_id, url, is_primary, sort_order) VALUES (?, ?, 1, 0)',
        [productId, p.images[0]]
      );
    }

    console.log(`✅ Created product: ${p.name} (id: ${productId})`);
  }

  // Add reviews (find buyer id)
  const [buyerRows] = await db.execute(
    'SELECT id FROM users WHERE email = ?', ['buyer@demo.com']
  );
  const buyerId = buyerRows[0]?.id;

  if (buyerId && productIds.length) {
    let reviewCount = 0;
    for (let i = 0; i < Math.min(REVIEW_TEXTS.length, productIds.length); i++) {
      const pid = productIds[i];
      const r   = REVIEW_TEXTS[i];
      const [ex] = await db.execute(
        'SELECT id FROM reviews WHERE product_id = ? AND user_id = ?',
        [pid, buyerId]
      );
      if (ex.length) continue;
      await db.execute(
        'INSERT INTO reviews (product_id, user_id, rating, comment) VALUES (?, ?, ?, ?)',
        [pid, buyerId, r.rating, r.comment]
      );
      reviewCount++;
    }
    if (reviewCount > 0) console.log(`✅ Added ${reviewCount} demo reviews`);
  }

  console.log('\n🎉 Seed complete!\n');
  console.log('Demo credentials:');
  console.log('  Seller 1:  seller1@demo.com / Demo@1234');
  console.log('  Seller 2:  seller2@demo.com / Demo@1234');
  console.log('  Buyer:     buyer@demo.com / Demo@1234');
  console.log('  Admin:     (from your ADMIN_EMAIL env var)');
  console.log('\nChange passwords before any real use.');

  process.exit(0);
}

seed().catch(err => {
  console.error('Seed failed:', err);
  process.exit(1);
});
