import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductModal from "../components/ProductModal";
import panasonicLogo from "../assets/midea.webp"

const products = [
  // ================= AIR CONDITIONERS =================
  {
    id: 1,
    name: "AEON Inverter AC",
    category: "Air Conditioners",
    image: "/assets/airconditioner.webp",
    description:
      "High efficiency inverter AC with fast cooling and low energy consumption.",
    rating: 4.7,
    stock: "In Stock",
    specs: {
      Energy: "Inverter",
      Warranty: "2 Years",
    },
    variants: [
      { label: "1 HP", price: 400000 },
      { label: "1.5 HP", price: 420000 },
      { label: "2 HP", price: 580000 },
    ],
  },

  {
    id: 4,
    name: "AEON ordinary  AC",
    category: "Air Conditioners",
    image: "/assets/airconditioner.webp",
    description:
      "High efficiency inverter AC with fast cooling and low energy consumption.",
    rating: 4.7,
    stock: "In Stock",
    specs: {
      Energy: "Inverter",
      Warranty: "2 Years",
    },
    variants: [
      { label: "1 HP", price: 300000 },
      { label: "1.5 HP", price: 325000 },
      { label: "2 HP", price: 490000 },
    ],
  },

  // ================= REFRIGERATORS =================
  {
    id: 2,
    name: "AEON Fridge Freezer",
    category: "Refrigerators",
    image: "/assets/refrigerator.webp",
    description:
      "Spacious double-door fridge freezer with frost-free cooling.",
    rating: 4.5,
    stock: "In Stock",
    specs: {
      Cooling: "Frost Free",
      Warranty: "2 Years",
    },
    variants: [
      { label: "250 Litres", price: 380000 },
      { label: "300 Litres", price: 420000 },
      { label: "400 Litres", price: 510000 },
    ],
  },

  // ================= WASHING MACHINES =================
  {
    id: 3,
    name: "Panasonic Washer Dryer",
    category: "Washing Machines",
    image: "/assets/washingmachine.webp",
    description:
      "Durable washer-dryer combo with multiple wash programs.",
    rating: 4.6,
    stock: "In Stock",
    specs: {
      Type: "Front Load",
      SpinSpeed: "1200 RPM",
    },
    variants: [
      { label: "7 KG", price: 350000 },
      { label: "8 KG", price: 395000 },
      { label: "10 KG", price: 460000 },
    ],
  },
];

const categories = [
  "All",
  "Air Conditioners",
  "Refrigerators",
  "Washing Machines",
  "Freezers",
  "Gas Cookers",
  "Television",
];

const Aeon = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  return (
    <section className="min-h-screen bg-slate-900 text-white overflow-hidden">
      {/* ================= HERO ================= */}
      <div className="relative py-24 text-center">
        <motion.img
          src={panasonicLogo}
          alt="Panasonic"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 mx-auto w-44 mb-6"
        />
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="relative z-10 text-4xl md:text-5xl font-bold"
        >
          AEON standards
        </motion.h1>
        <p className="relative z-10 text-gray-300 mt-3">
          Trusted Quality & Performance
        </p>
      </div>

      {/* ================= FILTER ================= */}
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-wrap gap-4 justify-center">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border transition-all ${
              activeCategory === cat
                ? "bg-gradient-to-r from-blue-500 to-purple-600 text-white border-transparent"
                : "border-gray-600 text-gray-300 hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ================= PRODUCTS ================= */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-24">
        {filteredProducts.map((product, index) => {
          const defaultVariant = product.variants[0];
          const [variant, setVariant] = useState(defaultVariant);

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              whileHover={{ y: -15, rotateY: 8, rotateX: 6, scale: 1.02 }}
              className="relative group cursor-pointer"
              style={{ perspective: "1000px", transformStyle: "preserve-3d" }}
              onClick={() => setSelectedProduct(product)}
            >
              <div className="bg-slate-800/60 backdrop-blur rounded-2xl p-5 border border-slate-700 shadow-xl h-full">
                <div className="bg-black/30 rounded-xl overflow-hidden mb-4">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>

                <h3 className="text-lg font-semibold mb-1">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-400 mb-2">
                  {product.category}
                </p>

                {/* VARIANT SELECT */}
                <select
                  className="w-full bg-slate-700 rounded-lg px-3 py-2 text-sm"
                  value={variant.label}
                  onClick={(e) => e.stopPropagation()}
                  onChange={(e) =>
                    setVariant(
                      product.variants.find(
                        (v) => v.label === e.target.value
                      )
                    )
                  }
                >
                  {product.variants.map((v) => (
                    <option key={v.label} value={v.label}>
                      {v.label}
                    </option>
                  ))}
                </select>

                {/* PRICE */}
                <p className="text-lg font-bold mt-3 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                  ₦{variant.price.toLocaleString()}
                </p>
              </div>

              <motion.div
                className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/40 to-purple-600/40 blur-xl opacity-0 group-hover:opacity-40 -z-10"
                transition={{ duration: 0.4 }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />
      )}
    </section>
  );
};

export default Aeon;
