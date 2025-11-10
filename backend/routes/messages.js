const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Message = require('../models/Message');

// Send message
router.post('/', auth, async (req,res) => {
  const { to, text } = req.body;
  if (!to || !text) return res.status(400).json({ message: 'to/text required' });
  const msg = await Message.create({ from: req.user.id, to, text });
  res.json(msg);
});

// Get conversation with a user
router.get('/:otherUserId', auth, async (req,res) => {
  const other = req.params.otherUserId;
  const conv = await Message.find({ $or: [
    { from: req.user.id, to: other },
    { from: other, to: req.user.id }
  ]}).sort('createdAt');
  res.json(conv);
});

module.exports = router;
