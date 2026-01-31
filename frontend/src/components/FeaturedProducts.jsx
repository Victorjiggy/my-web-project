import React, { useState } from "react";
import image from "../assets/airconditioner.webp";
import ProductModal from "../components/ProductModal"; // ✅ Import reusable modal

const products = [
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Midea 1.5HP Air Conditioner (Split Unit)",
    price: 235000,
    img: [image],
    description:
      "Midea split AC delivers fast cooling, energy efficiency, and quiet operation, perfect for bedrooms and living rooms.",
    category: "Air Conditioner",
    rating: 4.8,
    stock: "In Stock",
    specs: {
      horsepower: "1.5HP",
      energy: "Energy Saving Inverter",
      noise: "Low Noise",
      features: "Turbo Cooling / Auto Restart",
    },
  },
  {
    name: "Bruhm 7KG Top Load Washing Machine",
    price: 185000,
    img: "https://images.pexels.com/photos/5591464/pexels-photo-5591464.jpeg",
    description:
      "A durable top-load washing machine with deep-clean technology and low water consumption.",
    category: "Washing Machine",
    rating: 4.7,
    stock: "In Stock",
    specs: {
      capacity: "7KG",
      type: "Top Load",
      drum: "Stainless Steel Drum",
      modes: "8 Wash Programs",
    },
  },
  // ...rest of products
];

function FeaturedProducts() {
  const [selectedProduct, setSelectedProduct] = useState(null);

  return (
    <>
      {/* PRODUCT GRID */}
      <section className="container mx-auto px-6 py-12" id="featuredproduct">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-red-400 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-4">
            Featured Products
          </h2>
          <p className="text-xl text-black">Shop at Exclusive Deals</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((product, i) => (
            <div
              key={i}
              onClick={() => setSelectedProduct(product)}
              className="relative rounded-xl overflow-hidden group cursor-pointer"
              style={{
                backgroundImage: `url(${product.img})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-blue-500/40 transition-all duration-500"></div>
              <div className="relative z-10 p-4 flex flex-col justify-end h-64 text-white">
                <h3 className="font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  {product.name}
                </h3>
                <p className="text-white">₦{product.price.toLocaleString()}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* REUSABLE MODAL */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </>
  );
}

export default FeaturedProducts;
