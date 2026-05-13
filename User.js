const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true },
  mobile: String,
  password: String,
  balance: { type: Number, default: 100 },
  banned: { type: Boolean, default: false }
});

module.exports = mongoose.model("User", userSchema);
