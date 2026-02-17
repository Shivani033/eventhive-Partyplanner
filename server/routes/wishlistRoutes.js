const express = require("express");
const Wishlist = require("../models/wishlist");
const Cart = require("../models/cart");
const router = express.Router();

// Add item
router.post("/", async (req, res) => {
  try {
    const wishlistItem = new Wishlist(req.body);
    await wishlistItem.save();
    res.json({ success: true, message: "Item added to wishlist" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Get all items
router.get("/", async (req, res) => {
  const items = await Wishlist.find();
  res.json(items);
});

// Remove item
router.delete("/:id", async (req, res) => {
  try {
    await Wishlist.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Item removed from wishlist" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Move item to cart
router.post("/move/:id", async (req, res) => {
  try {
    const item = await Wishlist.findById(req.params.id);
    if (!item) return res.status(404).json({ success: false, message: "Item not found" });

    const cartItem = new Cart({ item: item.item, image: item.image, source: "wishlist" });
    await cartItem.save();
    await Wishlist.findByIdAndDelete(req.params.id);

    res.json({ success: true, message: "Item moved to cart" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Clear wishlist
router.delete("/", async (req, res) => {
  try {
    await Wishlist.deleteMany({});
    res.json({ success: true, message: "Wishlist cleared" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
