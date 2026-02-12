const mongoose = require('mongoose');

const { Schema } = mongoose;

const userSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    password: { type: String, required: true },
    // role: { type: String, enum: ['user', 'admin'], default: 'user' },
    refreshTokens: [{ type: String }],
  },
  { timestamps: true }
);

module.exports = mongoose.model('User', userSchema);