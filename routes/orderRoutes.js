const express = require("express");
const router = express.Router();
const Order = require("../models/Order");

// Create a new order
router.post("/", async (req, res) => {
  try {
    const { userEmail, userName, productName, price, quantity } = req.body;
    
    // Calculate total price. Price is a string like "₹99". We extract the number.
    const priceNum = parseInt(price.replace(/[^0-9]/g, ""), 10);
    const totalPrice = priceNum * quantity;

    const newOrder = await Order.create({
      userEmail,
      userName,
      productName,
      price,
      quantity,
      totalPrice,
    });

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get orders by user email
router.get("/user/:email", async (req, res) => {
  try {
    const orders = await Order.find({ userEmail: req.params.email }).sort({ orderDate: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all orders (for admin)
router.get("/", async (req, res) => {
  try {
    const orders = await Order.aggregate([
      {
        $lookup: {
          from: "users",
          localField: "userEmail",
          foreignField: "email",
          as: "userDetails"
        }
      },
      {
        $unwind: {
          path: "$userDetails",
          preserveNullAndEmptyArrays: true
        }
      },
      {
        $addFields: {
          address: "$userDetails.address",
          phone: "$userDetails.phone"
        }
      },
      {
        $project: {
          userDetails: 0
        }
      },
      {
        $sort: { orderDate: -1 }
      }
    ]);
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update an order (for admin)
router.put("/:id", async (req, res) => {
  try {
    const { productName, price, quantity } = req.body;
    
    let formattedPrice = price.trim();
    if (!formattedPrice.startsWith("₹")) {
      formattedPrice = `₹${formattedPrice}`;
    }

    const priceNum = parseInt(formattedPrice.replace(/[^0-9]/g, ""), 10);
    const totalPrice = priceNum * quantity;

    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { productName, price: formattedPrice, quantity, totalPrice },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Mark order as delivered (for admin)
router.patch("/:id/deliver", async (req, res) => {
  try {
    const updatedOrder = await Order.findByIdAndUpdate(
      req.params.id,
      { status: "Delivered" },
      { new: true }
    );

    if (!updatedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }

    res.json(updatedOrder);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Delete an order (for admin)
router.delete("/:id", async (req, res) => {
  try {
    const deletedOrder = await Order.findByIdAndDelete(req.params.id);
    if (!deletedOrder) {
      return res.status(404).json({ error: "Order not found" });
    }
    res.json({ message: "Order deleted successfully" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
