const mongoose = require('mongoose');

const SupplySchema = new mongoose.Schema({
  supplier_name: {
    type: String,
    required: true,
    trim: true
  },
  item_name: {
    type: String,
    required: true,
    trim: true
  },
  quantity: {
    type: Number,
    required: true,
    min: 0
  },
  unit: {
    type: String,
    required: true,
    default: 'units'
  },
  expected_delivery_date: {
    type: Date,
    required: true
  },
  order_date: {
    type: Date,
    default: Date.now
  },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'shipped', 'delivered', 'delayed', 'cancelled'],
    default: 'pending'
  },
  priority: {
    type: String,
    enum: ['low', 'medium', 'high', 'critical'],
    default: 'medium'
  },
  cost: {
    type: Number,
    min: 0
  },
  notes: {
    type: String,
    trim: true
  },
  location: {
    type: String,
    trim: true
  },
  contact_person: {
    type: String,
    trim: true
  },
  contact_email: {
    type: String,
    trim: true
  },
  contact_phone: {
    type: String,
    trim: true
  }
}, {
  timestamps: true
});

// Index for better query performance
SupplySchema.index({ expected_delivery_date: 1 });
SupplySchema.index({ supplier_name: 1 });
SupplySchema.index({ status: 1 });

module.exports = mongoose.model('Supply', SupplySchema);
