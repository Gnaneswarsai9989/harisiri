const express = require('express');
const router = express.Router();
const Ad = require('../models/Ad');
const { protect, adminOnly } = require('../middleware/auth');
const { cloudinary } = require('../config/cloudinary');

router.get('/',       async (req, res) => {
  const ads = await Ad.find({ active: true }).sort({ order: 1, createdAt: -1 });
  res.json({ success: true, ads });
});
router.get('/all',    protect, adminOnly, async (req, res) => {
  const ads = await Ad.find().sort({ order: 1, createdAt: -1 });
  res.json({ success: true, ads });
});
router.post('/',      protect, adminOnly, async (req, res) => {
  const ad = await Ad.create(req.body);
  res.status(201).json({ success: true, ad });
});
router.put('/:id',    protect, adminOnly, async (req, res) => {
  const ad = await Ad.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ success: true, ad });
});
router.delete('/:id', protect, adminOnly, async (req, res) => {
  const ad = await Ad.findById(req.params.id);
  if (ad?.imagePublicId) await cloudinary.uploader.destroy(ad.imagePublicId).catch(console.error);
  await ad?.deleteOne();
  res.json({ success: true });
});

module.exports = router;
