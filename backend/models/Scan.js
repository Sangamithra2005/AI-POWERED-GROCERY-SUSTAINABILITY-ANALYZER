const mongoose = require('mongoose');

const scanSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: false },
  filename: String,           // file path under uploads
  productName: String,
  description: String,
  ecoScore: Number,
  carbon: String,
  water: String,
  recyclability: String,
  impact: String,
  recyclabilityInfo: String,
  alternatives: Array,       // array of {name, image, desc}
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Scan', scanSchema);
