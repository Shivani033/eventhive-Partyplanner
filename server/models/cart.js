const mongoose = require("mongoose");

const CartSchema = new mongoose.Schema({
  item: { type: String, required: true },
  image: { type: String },   // store image URL
  quantity: { type: Number, default: 1 },
  source: { type: String }
});

module.exports = mongoose.model("Cart", CartSchema);
