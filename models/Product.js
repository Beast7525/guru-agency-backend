const mongoose = require("mongoose");

const ProductSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    unique: true,
  },
  price: {
    type: String,
    required: true,
  },
  category: {
    type: String,
    required: true,
    // Ms (Milkshake), Fm (Flavoured Milk), Sd (Sensodyne), Sn (Snack), Pa (Park Avenue), Mj (Maa Juice)
  },
  img: {
    type: String,
    default: "",
  },
});

module.exports = mongoose.model("Product", ProductSchema);
