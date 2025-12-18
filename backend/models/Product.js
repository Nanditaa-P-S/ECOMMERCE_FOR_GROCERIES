const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    price: {
      type: Number,
      required: true,
    },
    unit: {
      type: String,
      enum: ["kg", "liter", "piece", "gram", "ml"],
      default: "kg",
    },
    category: {
      type: String,
      enum: ["Vegetables", "Fruits", "Dairy", "Grains", "Beverages", "Snacks"],
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
