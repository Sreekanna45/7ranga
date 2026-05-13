const mongoose = require("mongoose");

const requestSchema = new mongoose.Schema({
  user: String,
  type: String,
  amount: Number,
  status: { type: String, default: "pending" },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model("Request", requestSchema);
