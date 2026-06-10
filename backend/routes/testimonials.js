const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');
const { protect, adminOnly, optionalAuth } = require('../middleware/auth');

router.get('/',     async (req, res) => {
  const t = await Testimonial.find({ approved: true }).sort({ createdAt: -1 });
  res.json({ success: true, testimonials: t });
});
router.post('/',    protect, async (req, res) => {
  const { name, location, rating, text } = req.body;
  const t = await Testimonial.create({
    user: req.user._id, name, location, rating, text,
    avatar: name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  });
  res.status(201).json({ success: true, testimonial: t });
});
router.delete('/:id', protect, adminOnly, async (req, res) => {
  await Testimonial.findByIdAndDelete(req.params.id);
  res.json({ success: true });
});

module.exports = router;
