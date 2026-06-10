const mongoose = require('mongoose');

const productSchema = new mongoose.Schema({
  name:          { type: String, required: true, trim: true },
  description:   { type: String, required: true },
  category:      { type: String, required: true, trim: true },
  price:         { type: Number, required: true, min: 0 },
  originalPrice: { type: Number, min: 0 },
  stock:         { type: Number, default: 0, min: 0 },
  images: [{
    url:      { type: String, required: true },
    publicId: { type: String } // Cloudinary public_id for deletion
  }],
  features:    [{ type: String }],
  amazonLink:  { type: String },
  featured:    { type: Boolean, default: false },
  isActive:    { type: Boolean, default: true },
  rating:      { type: Number, default: 0, min: 0, max: 5 },
  reviewCount: { type: Number, default: 0 },
  sold:        { type: Number, default: 0 },
  tags:        [{ type: String }]
}, { timestamps: true });

// Virtual for discount percent
productSchema.virtual('discountPercent').get(function() {
  if (!this.originalPrice || this.originalPrice <= this.price) return 0;
  return Math.round((1 - this.price / this.originalPrice) * 100);
});

productSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Product', productSchema);
