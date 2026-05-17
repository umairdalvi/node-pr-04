const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String },
  username: { type: String, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  phone: { type: String, unique: true, sparse: true },
  password: { type: String, required: true },
  role: { type: String, required: true, default: 'admin' },
  avatar: { type: String },
  location: { type: String },
  bio: { type: String },
  otp: { type: Number, default: null }
});

module.exports = mongoose.model('User', userSchema, 'users');
