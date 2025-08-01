const Supply = require('./models/Supply');
const mongoose = require('mongoose');

// Realistic supplier and product data
const suppliers = {
  walmart: [
    { name: "Procter & Gamble", types: ["Consumer Goods", "Personal Care"] },
    { name: "Unilever", types: ["Personal Care", "Food"] },
    { name: "Coca-Cola", types: ["Beverages"] },
    { name: "PepsiCo", types: ["Beverages", "Food & Snacks"] },
    { name: "Kellogg Company", types: ["Food & Snacks"] },
    { name: "General Mills", types: ["Food & Snacks"] },
    { name: "Johnson & Johnson", types: ["Healthcare", "Personal Care"] },
    { name: "Kraft Heinz", types: ["Food"] },
    { name: "Nestle", types: ["Food", "Beverages"] },
    { name: "Mars Inc", types: ["Food & Snacks"] }
  ],
  amazon: [
    { name: "Samsung Electronics", types: ["Electronics"] },
    { name: "Apple Inc", types: ["Electronics"] },
    { name: "Nike Inc", types: ["Apparel & Footwear"] },
    { name: "Adidas", types: ["Apparel & Footwear"] },
    { name: "Sony Corporation", types: ["Electronics", "Media"] },
    { name: "Dell Technologies", types: ["Electronics", "Computers"] },
    { name: "HP Inc", types: ["Electronics", "Computers"] },
    { name: "Mattel Inc", types: ["Toys & Games"] },
    { name: "Random House", types: ["Books & Media"] },
    { name: "Whirlpool Corporation", types: ["Home Appliances"] }
  ],
  target: [
    { name: "Target Corporation", types: ["Private Label"] },
    { name: "Hasbro", types: ["Toys & Games"] },
    { name: "LEGO Group", types: ["Toys & Games"] },
    { name: "L'Oreal", types: ["Personal Care", "Beauty"] },
    { name: "Revlon", types: ["Beauty"] },
    { name: "Hanes Brands", types: ["Apparel & Footwear"] },
    { name: "Carter's", types: ["Children's Apparel"] },
    { name: "Rubbermaid", types: ["Home & Garden"] },
    { name: "Black & Decker", types: ["Tools & Hardware"] },
    { name: "Cuisinart", types: ["Kitchen & Dining"] }
  ],
  costco: [
    { name: "Kirkland Signature", types: ["Private Label"] },
    { name: "Tyson Foods", types: ["Food", "Meat & Poultry"] },
    { name: "Hormel Foods", types: ["Food", "Meat & Poultry"] },
    { name: "Tide (Bulk)", types: ["Consumer Goods"] },
    { name: "Bounty (Bulk)", types: ["Consumer Goods"] },
    { name: "Huggies (Bulk)", types: ["Baby Care"] },
    { name: "Pampers (Bulk)", types: ["Baby Care"] },
    { name: "Energizer", types: ["Electronics", "Batteries"] },
    { name: "Duracell", types: ["Electronics", "Batteries"] },
    { name: "Vitamix", types: ["Kitchen & Dining"] }
  ]
};

const locations = {
  walmart: [
    "Walmart DC - Bentonville, AR",
    "Walmart DC - Dallas, TX", 
    "Walmart DC - Orlando, FL",
    "Walmart DC - Chicago, IL",
    "Walmart DC - Phoenix, AZ",
    "Walmart DC - Atlanta, GA"
  ],
  amazon: [
    "Amazon FC - Seattle, WA",
    "Amazon FC - Phoenix, AZ",
    "Amazon FC - Nashville, TN",
    "Amazon FC - Baltimore, MD",
    "Amazon FC - Indianapolis, IN",
    "Amazon FC - Denver, CO"
  ],
  target: [
    "Target DC - Minneapolis, MN",
    "Target DC - Lacey, WA",
    "Target DC - Albany, NY",
    "Target DC - Rialto, CA",
    "Target DC - Oconomowoc, WI",
    "Target DC - DeKalb, IL"
  ],
  costco: [
    "Costco Depot - Issaquah, WA",
    "Costco Depot - Los Angeles, CA",
    "Costco Depot - Chicago, IL",
    "Costco Depot - Atlanta, GA",
    "Costco Depot - Frederick, MD",
    "Costco Depot - Phoenix, AZ"
  ]
};

const statuses = ["pending", "confirmed", "shipped", "delivered", "delayed", "cancelled"];
const priorities = ["low", "medium", "high", "critical"];

// Item names by category
const itemNames = {
  "Consumer Goods": ["Tide Detergent", "Dawn Dish Soap", "Bounty Paper Towels", "Charmin Toilet Paper"],
  "Personal Care": ["Crest Toothpaste", "Head & Shoulders Shampoo", "Olay Moisturizer", "Gillette Razors"],
  "Beverages": ["Coca-Cola Classic", "Sprite", "Diet Coke", "Smartwater"],
  "Food & Snacks": ["Lay's Potato Chips", "Oreo Cookies", "Cheerios Cereal", "Kraft Mac & Cheese"],
  "Food": ["Heinz Ketchup", "Kraft Singles", "Oscar Mayer Bologna", "Philadelphia Cream Cheese"],
  "Electronics": ["Galaxy S24", "MacBook Air", "AirPods Pro", "iPad", "Dell Laptop"],
  "Apparel & Footwear": ["Air Jordan Sneakers", "Nike Dri-FIT Shirt", "Adidas Track Pants", "Levi's Jeans"],
  "Home Appliances": ["Whirlpool Washer", "KitchenAid Mixer", "Dyson Vacuum", "Instant Pot"],
  "Books & Media": ["Bestseller Fiction", "Educational Textbooks", "Children's Books", "Audio Books"],
  "Toys & Games": ["Barbie Dolls", "Hot Wheels Cars", "LEGO Sets", "Board Games"],
  "Healthcare": ["Band-Aid Bandages", "Tylenol", "Johnson's Baby Shampoo", "Neosporin"],
  "Computers": ["Dell Desktop", "HP Printer", "Logitech Mouse", "Microsoft Keyboard"],
  "Media": ["PlayStation Games", "Blu-ray Movies", "Vinyl Records", "Gaming Headsets"],
  "Private Label": ["Store Brand Coffee", "Generic Vitamins", "House Brand Snacks", "Store Brand Cereal"],
  "Beauty": ["Foundation", "Lipstick", "Mascara", "Nail Polish", "Perfume"],
  "Children's Apparel": ["Baby Onesies", "Kids T-Shirts", "Toddler Pajamas", "Children's Socks"],
  "Home & Garden": ["Storage Containers", "Garden Tools", "Outdoor Furniture", "Plant Pots"],
  "Tools & Hardware": ["Drill Sets", "Screwdriver Sets", "Hammers", "Tool Boxes"],
  "Kitchen & Dining": ["Blenders", "Coffee Makers", "Dinner Sets", "Cookware"],
  "Meat & Poultry": ["Chicken Breast", "Ground Beef", "Pork Chops", "Turkey Slices"],
  "Baby Care": ["Diapers", "Baby Wipes", "Baby Formula", "Baby Food"],
  "Batteries": ["AA Batteries", "AAA Batteries", "9V Batteries", "Rechargeable Batteries"]
};

function getRandomElement(array) {
  return array[Math.floor(Math.random() * array.length)];
}

function getRandomQuantity(type) {
  const ranges = {
    "Electronics": [100, 5000],
    "Food": [10000, 100000],
    "Beverages": [20000, 150000],
    "Personal Care": [5000, 50000],
    "Apparel & Footwear": [1000, 25000],
    "Home Appliances": [50, 1000],
    "Books & Media": [5000, 40000],
    "Toys & Games": [1000, 15000],
    "default": [1000, 20000]
  };
  
  const range = ranges[type] || ranges.default;
  return Math.floor(Math.random() * (range[1] - range[0] + 1)) + range[0];
}

function getRandomDate() {
  const start = new Date();
  const end = new Date();
  end.setDate(start.getDate() + 30);
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateSupplyData(retailer, count) {
  const data = [];
  const supplierList = suppliers[retailer];
  const locationList = locations[retailer];
  
  for (let i = 0; i < count; i++) {
    const supplier = getRandomElement(supplierList);
    const supplyType = getRandomElement(supplier.types);
    const items = itemNames[supplyType] || ["Generic Item"];
    const itemName = getRandomElement(items);
    
    data.push({
      supplier_name: supplier.name,
      item_name: itemName,
      quantity: getRandomQuantity(supplyType),
      unit: "units",
      expected_delivery_date: getRandomDate(),
      status: getRandomElement(statuses),
      priority: getRandomElement(priorities),
      cost: Math.floor(Math.random() * 100000) + 1000,
      location: getRandomElement(locationList),
      notes: `${retailer.charAt(0).toUpperCase() + retailer.slice(1)}-style supply chain item`,
      contact_person: "Supply Manager",
      contact_email: `supply@${supplier.name.toLowerCase().replace(/\s+/g, '')}.com`
    });
  }
  
  return data;
}

async function seedLargeRetailerDataset() {
  try {
    console.log('🏪 Generating comprehensive retailer supply chain data...');
    
    // Clear existing data
    await Supply.deleteMany({});
    console.log('🗑️  Cleared existing supply data');
    
    // Generate much larger datasets
    console.log('📊 Generating Walmart-style data (500 items)...');
    const walmartData = generateSupplyData('walmart', 500);
    await Supply.insertMany(walmartData);
    console.log(`✅ Added ${walmartData.length} Walmart-style supply records`);
    
    console.log('📦 Generating Amazon-style data (500 items)...');
    const amazonData = generateSupplyData('amazon', 500);
    await Supply.insertMany(amazonData);
    console.log(`✅ Added ${amazonData.length} Amazon-style supply records`);
    
    // Generate additional retail chains for more diversity
    console.log('🏬 Generating Target-style data (300 items)...');
    const targetData = generateSupplyData('target', 300);
    await Supply.insertMany(targetData);
    console.log(`✅ Added ${targetData.length} Target-style supply records`);
    
    console.log('🛒 Generating Costco-style data (200 items)...');
    const costcoData = generateSupplyData('costco', 200);
    await Supply.insertMany(costcoData);
    console.log(`✅ Added ${costcoData.length} Costco-style supply records`);
    
    // Display summary
    const totalSupplies = await Supply.countDocuments();
    const statusCounts = await Supply.aggregate([
      { $group: { _id: "$status", count: { $sum: 1 } } }
    ]);
    
    const priorityCounts = await Supply.aggregate([
      { $group: { _id: "$priority", count: { $sum: 1 } } }
    ]);
    
    console.log('\n📊 Dataset Summary:');
    console.log(`Total Supplies: ${totalSupplies}`);
    console.log('\nStatus Distribution:');
    statusCounts.forEach(item => {
      console.log(`  ${item._id}: ${item.count}`);
    });
    console.log('\nPriority Distribution:');
    priorityCounts.forEach(item => {
      console.log(`  ${item._id}: ${item.count}`);
    });
    
    console.log('\n🎉 Large retailer dataset generation completed!');
    console.log('💡 You now have 1,500+ supply chain records to work with');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error generating retailer dataset:', error);
    process.exit(1);
  }
}

// Connect to MongoDB and generate data
require('dotenv').config();
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/supply_ai_app')
  .then(() => {
    console.log('📊 Connected to MongoDB for dataset generation');
    return seedLargeRetailerDataset();
  })
  .catch(err => {
    console.error('❌ MongoDB connection error:', err);
    process.exit(1);
  });
