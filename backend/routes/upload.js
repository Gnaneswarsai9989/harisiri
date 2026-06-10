const express = require('express');
const router = express.Router();
const { uploadProduct, uploadAd, cloudinary } = require('../config/cloudinary');
const { protect, adminOnly } = require('../middleware/auth');

// POST /api/upload/product — Upload product image to Cloudinary
router.post('/product', protect, adminOnly, (req, res) => {
  uploadProduct.single('image')(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    res.json({
      success: true,
      url:      req.file.path,        // Cloudinary URL
      publicId: req.file.filename,    // Cloudinary public_id
    });
  });
});

// POST /api/upload/ad — Upload ad banner image to Cloudinary
router.post('/ad', protect, adminOnly, (req, res) => {
  uploadAd.single('image')(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.file) return res.status(400).json({ success: false, message: 'No file uploaded' });

    res.json({
      success: true,
      url:      req.file.path,
      publicId: req.file.filename,
    });
  });
});

// POST /api/upload/multiple — Upload multiple product images
router.post('/multiple', protect, adminOnly, (req, res) => {
  uploadProduct.array('images', 5)(req, res, (err) => {
    if (err) return res.status(400).json({ success: false, message: err.message });
    if (!req.files?.length) return res.status(400).json({ success: false, message: 'No files uploaded' });

    const uploaded = req.files.map(f => ({ url: f.path, publicId: f.filename }));
    res.json({ success: true, images: uploaded });
  });
});

// DELETE /api/upload/:publicId — Delete image from Cloudinary
router.delete('/:publicId', protect, adminOnly, async (req, res) => {
  try {
    const publicId = decodeURIComponent(req.params.publicId);
    await cloudinary.uploader.destroy(publicId);
    res.json({ success: true, message: 'Image deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
