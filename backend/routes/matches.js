const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Profile = require('../models/Profile');
const Match = require('../models/Match');

// Basic search for potential matches using preferences
router.get('/search', auth, async (req, res) => {
  // simple filter from query: gender, minAge, maxAge, location
  const { gender, minAge, maxAge, location, page = 1, limit = 10 } = req.query;
  const filter = {};
  if (gender && gender !== 'any') filter.gender = gender;
  if (minAge) filter.age = { ...filter.age, $gte: Number(minAge) };
  if (maxAge) filter.age = { ...filter.age, $lte: Number(maxAge) };
  if (location) filter['location.city'] = { $regex: location, $options: 'i' };

  const skip = (page - 1) * limit;
  const profiles = await Profile.find(filter).skip(skip).limit(Number(limit)).populate('user', 'email');
  res.json(profiles);
});

// Send interest
router.post('/interest/:toId', auth, async (req, res) => {
  try {
    const m = await Match.findOneAndUpdate(
      { from: req.user.id, to: req.params.toId },
      { $setOnInsert: { from: req.user.id, to: req.params.toId } },
      { upsert: true, new: true }
    );
    res.json(m);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Accept/Reject
router.post('/respond/:matchId', auth, async (req, res) => {
  const { status } = req.body; // accepted/rejected
  if (!['accepted','rejected'].includes(status)) return res.status(400).json({ message: 'Invalid status' });
  const match = await Match.findById(req.params.matchId);
  if (!match) return res.status(404).json({ message: 'Not found' });
  // ensure the user is the 'to' of the match
  if (String(match.to) !== req.user.id) return res.status(403).json({ message: 'Forbidden' });
  match.status = status;
  await match.save();
  res.json(match);
});

module.exports = router;
