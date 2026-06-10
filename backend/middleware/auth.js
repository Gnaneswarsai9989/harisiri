const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyFirebaseToken } = require('../config/firebase');

// Protect routes - verify JWT or Firebase token
const protect = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization?.startsWith('Bearer ')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({ success: false, message: 'Not authorized. Please login.' });
    }

    // Try JWT first
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
      if (!req.user) throw new Error('User not found');
      return next();
    } catch (jwtErr) {
      // Try Firebase token
      const firebaseUser = await verifyFirebaseToken(token);
      if (firebaseUser) {
        // Find or create user from Firebase
        let user = await User.findOne({ email: firebaseUser.email });
        if (!user) {
          user = await User.create({
            name:          firebaseUser.name || firebaseUser.email.split('@')[0],
            email:         firebaseUser.email,
            firebaseUid:   firebaseUser.uid,
            avatar:        firebaseUser.picture,
            isVerified:    true,
            authProvider:  'google',
          });
        }
        req.user = user;
        return next();
      }
      return res.status(401).json({ success: false, message: 'Invalid or expired token.' });
    }
  } catch (err) {
    return res.status(401).json({ success: false, message: 'Authentication failed.' });
  }
};

// Admin only middleware
const adminOnly = (req, res, next) => {
  if (req.user?.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Admin access required.' });
  }
  next();
};

// Optional auth — doesn't fail if no token
const optionalAuth = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(' ')[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      req.user = await User.findById(decoded.id).select('-password');
    }
  } catch (_) {}
  next();
};

module.exports = { protect, adminOnly, optionalAuth };
