const express = require("express");
const router = express.Router();
const Product = require("../models/Product");

// Get all products
router.get("/", async (req, res) => {
  try {
    const products = await Product.find().sort({ name: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get products by category
router.get("/category/:category", async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.category }).sort({ name: 1 });
    res.json(products);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Add a new product (for admin)
router.post("/", async (req, res) => {
  try {
    const { name, price, category, img } = req.body;
    
    // Auto prefix currency symbol if not present
    let formattedPrice = price.trim();
    if (!formattedPrice.startsWith("₹")) {
      formattedPrice = `₹${formattedPrice}`;
    }

    const newProduct = await Product.create({
      name,
      price: formattedPrice,
      category,
      img: img || "",
    });
    res.status(201).json(newProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Edit product (for admin)
router.put("/:id", async (req, res) => {
  try {
    const { name, price, category, img } = req.body;
    
    const updateData = {};
    if (name) updateData.name = name;
    if (price) {
      let formattedPrice = price.trim();
      if (!formattedPrice.startsWith("₹")) {
        formattedPrice = `₹${formattedPrice}`;
      }
      updateData.price = formattedPrice;
    }
    if (category) updateData.category = category;
    if (img !== undefined) updateData.img = img;

    const updatedProduct = await Product.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true }
    );

    if (!updatedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }

    res.json(updatedProduct);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete product (for admin)
router.delete("/:id", async (req, res) => {
  try {
    const deletedProduct = await Product.findByIdAndDelete(req.params.id);
    if (!deletedProduct) {
      return res.status(404).json({ error: "Product not found" });
    }
    res.json({ message: "Product deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
