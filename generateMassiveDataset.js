const Supply = require('./models/Supply');
const mongoose = require('mongoose');

// Ultra-large dataset generator for enterprise-scale testing
const TOTAL_RECORDS = 10000; // Generate 10,000 records

// Comprehensive supplier database
const enterpriseSuppliers = [
  // Fortune 500 Consumer Goods
  "Procter & Gamble", "Unilever", "Coca-Cola", "PepsiCo", "Nestle", "Johnson & Johnson",
  "Kraft Heinz", "General Mills", "Kellogg Company", "Mars Inc", "Mondelez International",
  
  // Technology Giants
  "Apple Inc", "Samsung Electronics", "Microsoft", "Dell Technologies", "HP Inc", "Sony Corporation",
  "LG Electronics", "Panasonic", "Canon", "Epson", "ASUS", "Lenovo",
  
  // Fashion & Apparel
  "Nike Inc", "Adidas", "Under Armour", "Puma", "VF Corporation", "Hanesbrands",
  "Ralph Lauren", "Gap Inc", "Levi Strauss & Co", "Carter's Inc",
  
  // Home & Appliances
  "Whirlpool Corporation", "GE Appliances", "Maytag", "Frigidaire", "KitchenAid",
  "Black & Decker", "DeWalt", "Stanley Tools", "Craftsman",
  
  // Food & Beverage Suppliers
  "Tyson Foods", "Hormel Foods", "ConAgra Foods", "Campbell Soup", "Heinz",
  "Dr Pepper Snapple", "Monster Beverage", "Red Bull", "Starbucks",
  
  // Pharmaceutical & Health
  "Pfizer", "Roche", "Novartis", "Merck", "Abbott", "Bayer", "3M",
  
  // Publishing & Media
  "Penguin Random House", "HarperCollins", "Simon & Schuster", "Hachette",
  
  // Toys & Entertainment
  "Mattel Inc", "Hasbro", "LEGO Group", "Spin Master", "VTech",
  
  // Beauty & Personal Care
  "L'Oreal", "Estee Lauder", "Revlon", "Maybelline", "CoverGirl"
];

const productCategories = [
  "Consumer Electronics", "Home Appliances", "Food & Beverages", "Personal Care",
  "Apparel & Footwear", "Health & Beauty", "Toys & Games", "Books & Media",
  "Home & Garden", "Sports & Outdoors", "Automotive", "Baby & Kids",
  "Pet Supplies", "Office Supplies", "Tools & Hardware", "Jewelry & Accessories"
];

const productItems = [
  // Electronics
  "Smartphones", "Laptops", "Tablets", "Smart TVs", "Gaming Consoles", "Headphones",
  "Cameras", "Smart Watches", "Speakers", "Computer Accessories",
  
  // Home
  "Refrigerators", "Washing Machines", "Microwaves", "Air Purifiers", "Vacuum Cleaners",
  "Kitchen Appliances", "Furniture", "Bedding", "Home Decor", "Lighting",
  
  // Food & Drink
  "Snack Foods", "Beverages", "Frozen Foods", "Canned Goods", "Cereals",
  "Dairy Products", "Meat Products", "Bakery Items", "Condiments", "Candy",
  
  // Personal Care
  "Shampoo", "Toothpaste", "Deodorant", "Skincare", "Makeup", "Fragrances",
  "Hair Care", "Body Care", "Oral Care", "Feminine Care",
  
  // Apparel
  "T-Shirts", "Jeans", "Dresses", "Shoes", "Activewear", "Underwear",
  "Jackets", "Accessories", "Handbags", "Jewelry",
  
  // Other
  "Books", "Toys", "Baby Products", "Pet Food", "Cleaning Supplies",
  "Office Supplies", "Sports Equipment", "Garden Tools", "Automotive Parts"
];

const statuses = ["pending", "confirmed", "shipped", "delivered", "delayed", "cancelled"];
const priorities = ["low", "medium", "high", "critical"];

const distributionCenters = [
  // Major US Distribution Hubs
  "DC - Los Angeles, CA", "DC - Chicago, IL", "DC - Atlanta, GA", "DC - Dallas, TX",
  "DC - Phoenix, AZ", "DC - Philadelphia, PA", "DC - Houston, TX", "DC - Detroit, MI",
  "DC - Boston, MA", "DC - Seattle, WA", "DC - San Francisco, CA", "DC - Miami, FL",
  "DC - Denver, CO", "DC - Las Vegas, NV", "DC - Minneapolis, MN", "DC - Cleveland, OH",
  "DC - Sacramento, CA", "DC - Kansas City, MO", "DC - Orlando, FL", "DC - Nashville, TN",
  
  // Regional Centers
  "Regional Hub - Northeast", "Regional Hub - Southeast", "Regional Hub - Midwest",
  "Regional Hub - Southwest", "Regional Hub - West Coast", "Regional Hub - Northwest",
  
  // Specialized Centers
  "Cold Storage Facility - Memphis, TN", "Electronics Hub - Austin, TX",
  "Fashion Center - New York, NY", "Automotive Parts - Detroit, MI"
];

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomQuantity() {
  // More realistic quantity distribution
  const weights = [
    { range: [1, 100], weight: 20 },        // Small quantities
    { range: [100, 1000], weight: 30 },     // Medium quantities  
    { range: [1000, 10000], weight: 35 },   // Large quantities
    { range: [10000, 100000], weight: 15 }  // Bulk quantities
  ];
  
  const totalWeight = weights.reduce((sum, w) => sum + w.weight, 0);
  let random = Math.random() * totalWeight;
  
  for (const weight of weights) {
    if (random < weight.weight) {
      const [min, max] = weight.range;
      return Math.floor(Math.random() * (max - min + 1)) + min;
    }
    random -= weight.weight;
  }
  
  return 1000; // fallback
}

function getRandomDate() {
  const start = new Date();
  start.setDate(start.getDate() - 30); // 30 days ago
  const end = new Date();
  end.setDate(end.getDate() + 60);     // 60 days from now
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function getRandomCost(quantity) {
  const basePrice = Math.random() * 50 + 5; // $5-$55 per unit
  return Math.floor(quantity * basePrice);
}

function generateBatchData(batchSize) {
  const data = [];
  
  for (let i = 0; i < batchSize; i++) {
    const supplier = getRandomElement(enterpriseSuppliers);
    const category = getRandomElement(productCategories);
    const item = getRandomElement(productItems);
    const quantity = getRandomQuantity();
    
    data.push({
      supplier_name: supplier,
      item_name: `${item} - ${category}`,
      quantity: quantity,
      unit: "units",
      expected_delivery_date: getRandomDate(),
      order_date: getRandomDate(),
      status: getRandomElement(statuses),
      priority: getRandomElement(priorities),
      cost: getRandomCost(quantity),
      location: getRandomElement(distributionCenters),
      notes: `Enterprise supply chain - Batch ${Math.floor(i / 100) + 1}`,
      contact_person: `Manager ${Math.floor(Math.random() * 1000)}`,
      contact_email: `supply${Math.floor(Math.random() * 1000)}@${supplier.toLowerCase().replace(/\s+/g, '').replace(/[^a-z0-9]/g, '')}.com`,
      contact_phone: `${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
    });
  }
  
  return data;
}

async function generateMassiveDataset() {
  try {
    console.log('🚀 Generating MASSIVE enterprise supply chain dataset...');
    console.log(`📊 Target: ${TOTAL_RECORDS.toLocaleString()} records`);
    
    // Clear existing data
    console.log('🗑️  Clearing existing data...');
    await Supply.deleteMany({});
    
    const batchSize = 500; // Insert in batches for better performance
    const totalBatches = Math.ceil(TOTAL_RECORDS / batchSize);
    
    let totalInserted = 0;
    
    for (let batch = 1; batch <= totalBatches; batch++) {
      const remainingRecords = TOTAL_RECORDS - totalInserted;
      const currentBatchSize = Math.min(batchSize, remainingRecords);
      
      console.log(`📦 Processing batch ${batch}/${totalBatches} (${currentBatchSize} records)...`);
      
      const batchData = generateBatchData(currentBatchSize);
      await Supply.insertMany(batchData);
      
      totalInserted += currentBatchSize;
      
      // Progress indicator
      const progress = ((batch / totalBatches) * 100).toFixed(1);
      console.log(`   ✅ Inserted ${totalInserted.toLocaleString()} records (${progress}% complete)`);
    }
    
    // Generate comprehensive statistics
    console.log('\n📊 Generating dataset statistics...');
    
    const totalSupplies = await Supply.countDocuments();
    
    const [statusStats, priorityStats, supplierStats, locationStats] = await Promise.all([
      Supply.aggregate([{ $group: { _id: "$status", count: { $sum: 1 } } }]),
      Supply.aggregate([{ $group: { _id: "$priority", count: { $sum: 1 } } }]),
      Supply.aggregate([{ $group: { _id: "$supplier_name", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 10 }]),
      Supply.aggregate([{ $group: { _id: "$location", count: { $sum: 1 } } }, { $sort: { count: -1 } }, { $limit: 10 }])
    ]);
    
    console.log('\n🎉 MASSIVE DATASET GENERATION COMPLETED! 🎉');
    console.log('=' .repeat(60));
    console.log(`📈 Total Records: ${totalSupplies.toLocaleString()}`);
    console.log(`🏢 Unique Suppliers: ${supplierStats.length}`);
    console.log(`📍 Distribution Centers: ${locationStats.length}`);
    
    console.log('\n📊 Status Distribution:');
    statusStats.forEach(item => {
      const percentage = ((item.count / totalSupplies) * 100).toFixed(1);
      console.log(`   ${item._id}: ${item.count.toLocaleString()} (${percentage}%)`);
    });
    
    console.log('\n⚡ Priority Distribution:');
    priorityStats.forEach(item => {
      const percentage = ((item.count / totalSupplies) * 100).toFixed(1);
      console.log(`   ${item._id}: ${item.count.toLocaleString()} (${percentage}%)`);
    });
    
    console.log('\n🔝 Top 10 Suppliers:');
    supplierStats.forEach((item, index) => {
      console.log(`   ${index + 1}. ${item._id}: ${item.count.toLocaleString()} items`);
    });
    
    console.log('\n📍 Top 10 Locations:');
    locationStats.forEach((item, index) => {
      console.log(`   ${index + 1}. ${item._id}: ${item.count.toLocaleString()} shipments`);
    });
    
    console.log('\n💡 Your application now has enterprise-scale data for testing!');
    console.log('🚀 Ready for high-performance analytics and AI predictions!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error generating massive dataset:', error);
    process.exit(1);
  }
}

// Connect and generate
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/supply_ai_app')
  .then(() => {
    console.log('📊 Connected to MongoDB for massive dataset generation');
    return generateMassiveDataset();
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
