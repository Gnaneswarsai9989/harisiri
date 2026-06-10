const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const userSchema = new mongoose.Schema({
  name:         { type: String, required: true, trim: true },
  email:        { type: String, required: true, unique: true, lowercase: true, trim: true },
  password:     { type: String, minlength: 6, select: false },
  phone:        { type: String, trim: true },
  city:         { type: String, trim: true },
  avatar:       { type: String },
  role:         { type: String, enum: ['user', 'admin'], default: 'user' },
  isVerified:   { type: Boolean, default: false },
  authProvider: { type: String, enum: ['local', 'google'], default: 'local' },
  firebaseUid:  { type: String },
  addresses: [{
    label:   String,
    line1:   String,
    city:    String,
    state:   String,
    pincode: String,
    phone:   String,
    isDefault: { type: Boolean, default: false }
  }]
}, { timestamps: true });

// Hash password before save
userSchema.pre('save', async function(next) {
  if (!this.isModified('password') || !this.password) return next();
  this.password = await bcrypt.hash(this.password, 12);
  next();
});

// Compare password
userSchema.methods.comparePassword = async function(candidatePassword) {
  return bcrypt.compare(candidatePassword, this.password);
};

module.exports = mongoose.model('User', userSchema);
