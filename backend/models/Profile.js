const mongoose = require('mongoose');

const ProfileSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  fullName: String,
  gender: { type: String, enum: ['male','female','other'] },
  dob: Date,
  age: Number,
  religion: String,
  caste: String,
  location: {
    city: String,
    state: String,
    country: String
  },
  education: String,
  profession: String,
  about: String,
  photos: [String], // URLs or file paths
  preferences: {
    gender: { type: String, enum: ['male','female','any'], default: 'any' },
    minAge: Number,
    maxAge: Number,
    location: String
  },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Profile', ProfileSchema);
