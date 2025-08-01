const Supply = require('./models/Supply');
const mongoose = require('mongoose');

// Sample data that simulates large retailer supply chains
const walmartStyleSupplies = [
  {
    supplier_name: "Procter & Gamble",
    supply_type: "Consumer Goods",
    quantity: 50000,
    expected_delivery_date: new Date('2025-08-15'),
    status: "In Transit",
    priority: "High",
    source_location: "Cincinnati, OH",
    destination: "Walmart DC - Bentonville, AR"
  },
  {
    supplier_name: "Unilever",
    supply_type: "Personal Care",
    quantity: 25000,
    expected_delivery_date: new Date('2025-08-10'),
    status: "Delayed",
    priority: "Critical",
    source_location: "Englewood Cliffs, NJ",
    destination: "Walmart DC - Dallas, TX"
  },
  {
    supplier_name: "Coca-Cola",
    supply_type: "Beverages",
    quantity: 100000,
    expected_delivery_date: new Date('2025-08-08'),
    status: "Delivered",
    priority: "Medium",
    source_location: "Atlanta, GA",
    destination: "Walmart DC - Orlando, FL"
  },
  {
    supplier_name: "Kellogg Company",
    supply_type: "Food & Snacks",
    quantity: 30000,
    expected_delivery_date: new Date('2025-08-12'),
    status: "Processing",
    priority: "High",
    source_location: "Battle Creek, MI",
    destination: "Walmart DC - Chicago, IL"
  }
];

const amazonStyleSupplies = [
  {
    supplier_name: "Samsung Electronics",
    supply_type: "Electronics",
    quantity: 15000,
    expected_delivery_date: new Date('2025-08-20'),
    status: "In Transit",
    priority: "High",
    source_location: "Seoul, South Korea",
    destination: "Amazon FC - Seattle, WA"
  },
  {
    supplier_name: "Nike Inc",
    supply_type: "Apparel & Footwear",
    quantity: 20000,
    expected_delivery_date: new Date('2025-08-18'),
    status: "Processing",
    priority: "Medium",
    source_location: "Beaverton, OR",
    destination: "Amazon FC - Phoenix, AZ"
  },
  {
    supplier_name: "Mattel Inc",
    supply_type: "Toys & Games",
    quantity: 8000,
    expected_delivery_date: new Date('2025-08-25'),
    status: "Delayed",
    priority: "Low",
    source_location: "El Segundo, CA",
    destination: "Amazon FC - Nashville, TN"
  },
  {
    supplier_name: "Random House",
    supply_type: "Books & Media",
    quantity: 40000,
    expected_delivery_date: new Date('2025-08-14'),
    status: "In Transit",
    priority: "Medium",
    source_location: "New York, NY",
    destination: "Amazon FC - Baltimore, MD"
  },
  {
    supplier_name: "Whirlpool Corporation",
    supply_type: "Home Appliances",
    quantity: 500,
    expected_delivery_date: new Date('2025-08-30'),
    status: "Processing",
    priority: "High",
    source_location: "Benton Harbor, MI",
    destination: "Amazon FC - Indianapolis, IN"
  }
];

async function seedRetailerData() {
  try {
    console.log('🏪 Seeding Walmart-style supply data...');
    await Supply.insertMany(walmartStyleSupplies);
    console.log(`✅ Successfully added ${walmartStyleSupplies.length} Walmart-style supplies`);
    
    console.log('📦 Seeding Amazon-style supply data...');
    await Supply.insertMany(amazonStyleSupplies);
    console.log(`✅ Successfully added ${amazonStyleSupplies.length} Amazon-style supplies`);
    
    console.log('🎉 Retail supply data seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error seeding retail data:', error);
    process.exit(1);
  }
}

// Connect to MongoDB and seed data
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/supply_ai_app')
  .then(() => {
    console.log('📊 Connected to MongoDB for retail data seeding');
    return seedRetailerData();
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
