const mongoose = require("mongoose");

const WishlistSchema = new mongoose.Schema({
  item: { type: String, required: true },
  image: { type: String }   // store image URL
});

module.exports = mongoose.model("Wishlist", WishlistSchema);
