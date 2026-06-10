const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  user:     { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name:     { type: String, required: true },
  location: String,
  rating:   { type: Number, required: true, min: 1, max: 5 },
  text:     { type: String, required: true },
  avatar:   String,
  approved: { type: Boolean, default: true },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
