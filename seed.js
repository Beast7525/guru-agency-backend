const Product = require("./models/Product");

const seedProducts = async () => {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      const initialProducts = [
        // Category Ms: Milkshake
        { name: "Vanilla Shake", price: "₹40", category: "Ms" },
        { name: "Belgian Shake", price: "₹40", category: "Ms" },
        { name: "Chocolate Shake", price: "₹40", category: "Ms" },
        { name: "Kaju Shake", price: "₹40", category: "Ms" },
        { name: "Strawberry Shake", price: "₹45", category: "Ms" },
        { name: "Coffee Shake", price: "₹45", category: "Ms" },
        { name: "Lassi", price: "₹50", category: "Ms" },

        // Category Fm: Flavoured Milk
        { name: "Badam Milk", price: "₹35", category: "Fm" },
        { name: "Rose Milk", price: "₹30", category: "Fm" },
        { name: "Pista Milk", price: "₹40", category: "Fm" },

        // Category Sd: Sensodyne
        { name: "Deep", price: "₹149", category: "Sd" },
        { name: "Fresh", price: "₹149", category: "Sd" },
        { name: "Pronamel", price: "₹149", category: "Sd" },
        { name: "Rapid", price: "₹149", category: "Sd" },
        { name: "Fresh Gel", price: "₹149", category: "Sd" },

        // Category Sn: Snacks
        { name: "Cupcake", price: "₹5", category: "Sn" },
        { name: "Rusk", price: "₹5", category: "Sn" },
        { name: "Moong Dal", price: "₹5", category: "Sn" },
        { name: "Mixture", price: "₹5", category: "Sn" },

        // Category Pa: Park Avenue
        { name: "Atlantic", price: "₹350", category: "Pa" },
        { name: "Neo", price: "₹159", category: "Pa" },
        { name: "Discover", price: "₹179", category: "Pa" },
        { name: "Wake Up", price: "₹199", category: "Pa" },
        { name: "Eternity", price: "₹189", category: "Pa" },
        { name: "Tuscany", price: "₹200", category: "Pa" },
        { name: "Voyage", price: "₹290", category: "Pa" },
        { name: "Amazon", price: "₹220", category: "Pa" },
        { name: "Alter", price: "₹300", category: "Pa" },

        // Category Mj: Maa Juice
        { name: "Maa Apple", price: "₹10", category: "Mj" },
        { name: "Maa Mango", price: "₹15", category: "Mj" },
        { name: "Maa Guava", price: "₹12", category: "Mj" },
        { name: "Maa Mango 1L", price: "₹50", category: "Mj" }
      ];
      await Product.insertMany(initialProducts);
      console.log("Database successfully seeded with initial products!");
    } else {
      console.log("Product database already initialized. Skipping seed.");
    }
  } catch (err) {
    console.error("Error seeding products database:", err);
  }
};

module.exports = seedProducts;
