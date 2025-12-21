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
    img: {
      type: [String],
      required: true,
    },
    description: {
      type: String,
    },
    category: {
      type: String,
      required: true,
    },
    brand: {
      type: String,
    },
    rating: {
      type: Number,
      default: 0,
    },
    stock: {
      type: String,
      default: "In Stock",
    },
    specs: {
      horsepower: String,
      energy: String,
      noise: String,
      features: String,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Product", productSchema);
