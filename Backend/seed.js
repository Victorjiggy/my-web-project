const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Product = require("./models/Product");

dotenv.config();

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error(err));

const products = [
  {
    name: "Midea 1.5HP Air Conditioner",
    price: 235000,
    img: ["/images/midea-ac.jpg"],
    description: "Fast cooling, energy saving AC",
    category: "Air Conditioner",
    brand: "Midea",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling",
    },
  },
];

const seedDB = async () => {
  try {
    await Product.deleteMany();
    await Product.insertMany(products);
    console.log("✅ Products inserted successfully");
    process.exit();
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

seedDB();
