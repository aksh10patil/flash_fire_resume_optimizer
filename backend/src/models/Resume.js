const mongoose = require('mongoose');
const { Schema } = mongoose;

const ResumeSchema = new Schema({
  ownerId: { type: String },
  baseText: { type: String, required: true },
  optimizedText: { type: String },
  optimizedAt: { type: Date }
}, { timestamps: true });

module.exports = mongoose.model('Resume', ResumeSchema);
