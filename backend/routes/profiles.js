const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Profile = require('../models/Profile');

// create or update profile
router.post('/', auth, async (req, res) => {
  try {
    const data = { ...req.body, user: req.user.id };
    console.log("Data", data);
    let profile = await Profile.findOne({ user: req.user.id });
    if (profile) {
      profile = await Profile.findOneAndUpdate({ user: req.user.id }, data, { new: true, upsert: true });
    } else {
      profile = await Profile.create(data);
    }
    res.json(profile);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// get own profile
router.get('/me', auth, async (req, res) => {
  const profile = await Profile.findOne({ user: req.user.id }).populate('user', 'email');
  res.json(profile);
});

// public profile by id
router.get('/:id', async (req, res) => {
  const profile = await Profile.findById(req.params.id).populate('user', 'email');
  if (!profile) return res.status(404).json({ message: 'Not found' });
  res.json(profile);
});

module.exports = router;
