const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
require('dotenv').config();

const User = require('./models/User');
const MenuItem = require('./models/MenuItem');

const seedDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ Connected to MongoDB for seeding');

    // Clear existing data
    await User.deleteMany({});
    await MenuItem.deleteMany({});
    console.log('🗑️  Cleared existing Users and MenuItems');

    // Create admin user
    const hashedPassword = await bcrypt.hash('admin123', 10);
    const admin = await User.create({
      name: 'Admin',
      email: 'admin@restaurant.com',
      password: hashedPassword,
      role: 'admin'
    });
    console.log(`👤 Admin created: ${admin.email} / admin123`);

    // Seed menu items — realistic Indian restaurant menu
    const menuItems = [
      // Starters
      {
        name: 'Samosa',
        description: 'Crispy golden pastry stuffed with spiced potatoes and peas, served with mint & tamarind chutney',
        price: 120,
        category: 'Starter',
        isAvailable: true
      },
      {
        name: 'Paneer Tikka',
        description: 'Smoky chargrilled cottage cheese cubes marinated in yogurt and aromatic spices',
        price: 220,
        category: 'Starter',
        isAvailable: true
      },

      // Main Course
      {
        name: 'Butter Chicken',
        description: 'Tender chicken in a rich, creamy tomato-butter sauce with a hint of fenugreek',
        price: 350,
        category: 'Main Course',
        isAvailable: true
      },
      {
        name: 'Palak Paneer',
        description: 'Fresh cottage cheese cubes simmered in a vibrant, velvety spinach gravy',
        price: 280,
        category: 'Main Course',
        isAvailable: true
      },
      {
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice layered with spiced chicken, saffron, and caramelized onions',
        price: 320,
        category: 'Main Course',
        isAvailable: true
      },

      // Desserts
      {
        name: 'Gulab Jamun',
        description: 'Soft golden milk dumplings soaked in warm rose-cardamom scented sugar syrup',
        price: 150,
        category: 'Dessert',
        isAvailable: true
      },
      {
        name: 'Rasmalai',
        description: 'Delicate spongy cottage cheese discs immersed in chilled saffron-pistachio milk',
        price: 180,
        category: 'Dessert',
        isAvailable: true
      },

      // Beverages
      {
        name: 'Mango Lassi',
        description: 'Thick, creamy yogurt smoothie blended with Alphonso mango pulp and a touch of cardamom',
        price: 130,
        category: 'Beverage',
        isAvailable: true
      }
    ];

    await MenuItem.insertMany(menuItems);
    console.log(`🍽️  ${menuItems.length} menu items seeded successfully`);

    console.log('\n✅ Seeding complete!');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.log('Admin Login:');
    console.log('  Email:    admin@restaurant.com');
    console.log('  Password: admin123');
    console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n');

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error('❌ Seeding failed:', err);
    process.exit(1);
  }
};

seedDB();
