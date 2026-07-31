const mongoose = require("mongoose");
require("dotenv").config();

const OrderSchema = new mongoose.Schema({
  userEmail: { type: String, required: true },
  userName: { type: String, required: true },
  productName: { type: String, required: true },
  price: { type: String, required: true },
  quantity: { type: Number, required: true },
  totalPrice: { type: Number, required: true },
  orderDate: { type: Date, default: Date.now },
  status: { type: String, default: "Pending" }
});

const Order = mongoose.model("Order", OrderSchema);

async function check() {
  console.log("Connecting to:", process.env.MONGO_URI);
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const count = await Order.countDocuments();
    console.log("Total orders in DB:", count);
    const orders = await Order.find().limit(5);
    console.log("Recent orders:", JSON.stringify(orders, null, 2));
    await mongoose.disconnect();
  } catch (err) {
    console.error("Error:", err);
  }
}

check();
