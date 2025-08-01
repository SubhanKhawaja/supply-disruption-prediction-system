const mongoose = require('mongoose');
const Admin = require('./models/Admin');

mongoose.connect('mongodb://localhost:27017/supply_ai_app', { useNewUrlParser: true, useUnifiedTopology: true });

Admin.create({ username: 'admin', password: 'admin123' })
  .then(() => {
    console.log('Admin user created');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error(err);
    mongoose.disconnect();
  });