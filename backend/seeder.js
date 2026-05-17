const mongoose = require('mongoose');
const dotenv = require('dotenv');
const User = require('./models/User');
const Product = require('./models/Product');

dotenv.config();

const sampleProducts = [
  {
    name: 'Wireless Bluetooth Headphones',
    description: 'Premium noise-cancelling wireless headphones with 30-hour battery life. Crystal clear sound with deep bass.',
    price: 2999,
    category: 'Electronics',
    brand: 'SoundMax',
    images: [{ url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400', alt: 'Headphones' }],
    stock: 50,
    isFeatured: true,
    rating: 4.5,
    tags: ['wireless', 'bluetooth', 'audio'],
  },
  {
    name: 'Smart Watch Pro',
    description: 'Feature-packed smartwatch with health monitoring, GPS, and 7-day battery. Water resistant up to 50m.',
    price: 7999,
    category: 'Electronics',
    brand: 'TechWear',
    images: [{ url: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=400', alt: 'Smart Watch' }],
    stock: 30,
    isFeatured: true,
    rating: 4.3,
    tags: ['smartwatch', 'fitness', 'health'],
  },
  {
    name: 'Men\'s Running Shoes',
    description: 'Lightweight and breathable running shoes with cushioned sole for maximum comfort during long runs.',
    price: 1499,
    category: 'Sports',
    brand: 'SpeedRun',
    images: [{ url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400', alt: 'Running Shoes' }],
    stock: 100,
    isFeatured: true,
    rating: 4.6,
    tags: ['shoes', 'running', 'sports'],
  },
  {
    name: 'Laptop Backpack 30L',
    description: 'Durable water-resistant backpack with dedicated laptop compartment (up to 15.6"), USB charging port.',
    price: 999,
    category: 'Other',
    brand: 'PackMate',
    images: [{ url: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400', alt: 'Backpack' }],
    stock: 75,
    isFeatured: false,
    rating: 4.2,
    tags: ['backpack', 'laptop', 'travel'],
  },
  {
    name: 'Cotton Crew Neck T-Shirt',
    description: '100% organic cotton crew neck t-shirt. Soft, breathable, and perfect for everyday wear.',
    price: 399,
    category: 'Clothing',
    brand: 'EcoWear',
    images: [{ url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=400', alt: 'T-Shirt' }],
    stock: 200,
    isFeatured: false,
    rating: 4.0,
    tags: ['tshirt', 'casual', 'cotton'],
  },
  {
    name: 'Stainless Steel Water Bottle',
    description: 'Double-wall insulated 750ml water bottle keeps drinks cold for 24 hours and hot for 12 hours.',
    price: 599,
    category: 'Sports',
    brand: 'HydroSteel',
    images: [{ url: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400', alt: 'Water Bottle' }],
    stock: 150,
    isFeatured: true,
    rating: 4.7,
    tags: ['bottle', 'hydration', 'fitness'],
  },
  {
    name: 'Wireless Mechanical Keyboard',
    description: 'Compact 75% wireless mechanical keyboard with RGB backlit keys, tactile switches, and 60-hour battery.',
    price: 3499,
    category: 'Electronics',
    brand: 'KeyMaster',
    images: [{ url: 'https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=400', alt: 'Keyboard' }],
    stock: 40,
    isFeatured: false,
    rating: 4.4,
    tags: ['keyboard', 'mechanical', 'gaming'],
  },
  {
    name: 'JavaScript: The Good Parts',
    description: 'A deep look at the good parts of JavaScript, a must-have for every web developer.',
    price: 349,
    category: 'Books',
    brand: 'O\'Reilly',
    images: [{ url: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400', alt: 'Book' }],
    stock: 60,
    isFeatured: false,
    rating: 4.8,
    tags: ['javascript', 'programming', 'book'],
  },
];

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Clear existing data
    await Product.deleteMany();
    await User.deleteMany();

    // Create admin user
    const admin = await User.create({
      name: 'Admin User',
      email: 'admin@ecommerce.com',
      password: 'admin123',
      role: 'admin',
    });

    // Create test user
    await User.create({
      name: 'Test User',
      email: 'user@ecommerce.com',
      password: 'user123',
      role: 'user',
    });

    // Insert products
    await Product.insertMany(sampleProducts);

    console.log('✅ Database seeded successfully!');
    console.log('👤 Admin: admin@ecommerce.com / admin123');
    console.log('👤 User: user@ecommerce.com / user123');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding error:', error.message);
    process.exit(1);
  }
};

seedDB();
