const mongoose = require('mongoose');
const Supply = require('./models/Supply');

mongoose.connect('mongodb://localhost:27017/supply_ai_app', { useNewUrlParser: true, useUnifiedTopology: true });

const suppliers = ['Fast Logistics', 'Slow Delivery Co', 'Medium Speed Supply', 'Express Freight', 'Reliable Transport', 'Unreliable Supplier'];
const items = ['Electronics', 'Clothing', 'Food Items', 'Medical Supplies', 'Automotive Parts', 'Construction Materials', 'Critical Components', 'Urgent Materials'];
const units = ['units', 'kg', 'liters', 'pieces', 'boxes', 'pallets'];
const statuses = ['pending', 'confirmed', 'shipped', 'delivered', 'delayed'];
const priorities = ['low', 'medium', 'high', 'critical'];

const records = [];
for (let i = 0; i < 50; i++) {
  const supplier = suppliers[Math.floor(Math.random() * suppliers.length)];
  const item = items[Math.floor(Math.random() * items.length)];
  const priority = priorities[Math.floor(Math.random() * priorities.length)];
  
  records.push({
    supplier_name: supplier,
    item_name: item,
    quantity: Math.floor(Math.random() * 500) + 1,
    unit: units[Math.floor(Math.random() * units.length)],
    expected_delivery_date: new Date(Date.now() + Math.floor(Math.random() * 30) * 24 * 3600 * 1000),
    order_date: new Date(Date.now() - Math.floor(Math.random() * 7) * 24 * 3600 * 1000),
    status: statuses[Math.floor(Math.random() * statuses.length)],
    priority: priority,
    cost: Math.floor(Math.random() * 10000) + 100,
    notes: `Sample supply item ${i + 1}`,
    location: `Warehouse ${Math.floor(Math.random() * 5) + 1}`,
    contact_person: `Contact ${Math.floor(Math.random() * 100) + 1}`,
    contact_email: `contact${Math.floor(Math.random() * 100) + 1}@supplier.com`,
    contact_phone: `+1-555-${Math.floor(Math.random() * 900) + 100}-${Math.floor(Math.random() * 9000) + 1000}`
  });
}

Supply.insertMany(records)
  .then(() => {
    console.log('Sample supplies seeded successfully!');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Error seeding supplies:', err);
    mongoose.disconnect();
  });