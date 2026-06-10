const mongoose = require('mongoose');

const adSchema = new mongoose.Schema({
  title:    { type: String, required: true },
  subtitle: String,
  image:    { type: String, required: true },
  imagePublicId: String,
  link:     { type: String, default: '/products' },
  active:   { type: Boolean, default: true },
  order:    { type: Number, default: 0 },
}, { timestamps: true });

module.exports = mongoose.model('Ad', adSchema);
