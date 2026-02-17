const express = require("express");
const Cart = require("../models/cart");
const router = express.Router();

// Add item
// router.post("/", async (req, res) => {
//   try {
//     const cartItem = new Cart(req.body);
//     await cartItem.save();
//     res.json({ success: true, message: "Item added to cart" });
//   } catch (err) {
//     res.status(500).json({ success: false, error: err.message });
//   }
// });
// Add item
router.post("/", async (req, res) => {
  try {
    const { item, image } = req.body;
    let cartItem = await Cart.findOne({ item });

    if (cartItem) {
      cartItem.quantity += 1;   // increase quantity
      await cartItem.save();
      res.json({ success: true, message: "Item quantity updated" });
    } else {
      cartItem = new Cart({ item, image, quantity: 1 });
      await cartItem.save();
      res.json({ success: true, message: "Item added to cart" });
    }
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});


// Get all items
router.get("/", async (req, res) => {
  const items = await Cart.find();
  res.json(items);
});

// Remove item
router.delete("/:id", async (req, res) => {
  try {
    await Cart.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Item removed from cart" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// Clear cart
router.delete("/", async (req, res) => {
  try {
    await Cart.deleteMany({});
    res.json({ success: true, message: "Cart cleared" });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
