const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const path = require("path");

const cartRoutes = require("./routes/cartRoutes");
const wishlistRoutes = require("./routes/wishlistRoutes");

const app = express();
app.use(express.json());
app.use(cors());

// Connect MongoDB
connectDB();

// Serve static frontend files (birthday folder)
app.use(express.static(path.join(__dirname, "..", "birthday")));

// API Routes
app.use("/api/cart", cartRoutes);
app.use("/api/wishlist", wishlistRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
