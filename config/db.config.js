const mongoose = require('mongoose');

const db = async () => {
  try {
    await mongoose.connect('mongodb://localhost:27017/admin_panel');
    console.log('DB Connection OK\n=========================================');
  } catch (error) {
    console.log(`DB Connection Error:\n\n${error}\n=========================================`);
  }
};

module.exports = db;
