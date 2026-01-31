import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductModal from "../components/ProductModal";
import mideaLogo from "../assets/Midea.webp";
import mideaAc1 from "../assets/WhatsApp Image 2025-12-31 at 01.30.53 (1).jpeg";
import mideaAc2 from "../assets/WhatsApp Image 2025-12-31 at 01.30.53.jpeg";
import mideatwin from "../assets/WhatsApp Image 2025-12-31 at 01.30.52 (1).jpeg";
import mideafront from "../assets/WhatsApp Image 2025-12-31 at 01.30.52.jpeg";
import mideatopload from "../assets/WhatsApp Image 2025-12-31 at 02.36.30.jpeg";
import mideamultidoor from "../assets/WhatsApp Image 2025-12-31 at 02.10.21.jpeg";
import mideasbs from "../assets/WhatsApp Image 2025-12-31 at 02.10.48.jpeg";
import mideatopmount from "../assets/WhatsApp Image 2025-12-31 at 02.10.48 (1).jpeg";
import mideasingle from "../assets/WhatsApp Image 2025-12-31 at 02.09.36.jpeg";
import mideagascooker from "../assets/WhatsApp Image 2025-12-31 at 02.08.43 (1).jpeg";
import mideahybridcooker from "../assets/WhatsApp Image 2025-12-31 at 02.08.43.jpeg";
import mideabuiltinoven from "../assets/WhatsApp Image 2025-12-31 at 02.27.21.jpeg";
import mideamicrowave from "../assets/WhatsApp Image 2025-12-31 at 02.08.42 (2).jpeg";
import mideadigitalmicro from "../assets/WhatsApp Image 2025-12-31 at 02.08.42 (1).jpeg";
import mideagashob from "../assets/WhatsApp Image 2025-12-31 at 02.27.19.jpeg";
import mideaairfryer from "../assets/WhatsApp Image 2025-12-31 at 02.08.42.jpeg";
import mideakettle from "../assets/WhatsApp Image 2025-12-31 at 02.08.41 (1).jpeg";
import mideablender from "../assets/WhatsApp Image 2025-12-31 at 02.08.41.jpeg";
import mideafan from "../assets/WhatsApp Image 2025-12-31 at 02.08.40.jpeg";
import mideawater from "../assets/WhatsApp Image 2025-12-31 at 02.08.37.jpeg";


const products = [
  // ================= AIR CONDITIONERS =================
  {
    id: 1,
    name: "Midea Ordinary AC",
    category: "Air Conditioners",
    image: [mideaAc1],
    description: "Energy saving inverter AC , price can be Negtiable",
    stock: "In Stock",
    variants: [
      { label: "1 HP", price: 320000 },
      { label: "1.5 HP", price: 440000 },
      { label: "2 HP", price: 510000 },
    ],
    specs: { Energy: "Inverter", Warranty: "2 Years" },
  },

   {
    id: 22,
    name: "Midea Inverter AC",
    category: "Air Conditioners",
    image: [mideaAc1],
    description: "Energy saving inverter AC , price can be Negtiable",
    stock: "In Stock",
    variants: [
      { label: "1 HP", price: 400000},
      { label: "1.5 HP", price: 425000 },
      { label: "2 HP", price: 600000 },
    ],
    specs: { Energy: "Inverter", Warranty: "2 Years" },
  },

  {
    id: 2,
    name: "Midea Floor Standing AC",
    category: "Air Conditioners",
    image: [mideaAc2],
    description: "Powerful cooling for large spaces , price can be Negtiable",
    stock: "In Stock",
    variants: [
      { label: "2 HP", price: 750000 },
      { label: "3 HP", price: 880000 },
      { label: "5 HP", price: 1250000 },
    ],
     specs: {Energy: "Inverter", Warranty: "2 Years" },
  },

  // ================= WASHING MACHINES =================
  {
    id: 4,
    name: "Midea Twin Tub Washer",
    category: "Washing Machines",
    image:[mideatwin],
    description: "Durable twin tub washer",
    stock: "Limited Stock",
    variants: [
      { label: "7 KG", price: 302000 },
      { label: "8 KG", price: 335000 },
      { label: "10 KG", price: 390000 },
    ],
    specs: {
      Type: "Twin Tub",
      SpinSpeed: "1200 RPM"
      ,
    },
  },

  {
    id: 5,
    name: "Midea Front Load Washer",
    category: "Washing Machines",
    image: [mideafront],
    description: "Advanced front load washing machine",
    stock: "In Stock",
    variants: [
      { label: "8 KG", price: 420000 },
      { label: "10 KG", price: 495000 },
      { label: "12 KG", price: 560000 },
    ],
     specs: { Type: "Front Load", SpinSpeed: "1400 RPM" },
  },
  // ================= WASHING MACHINES =================
{
  id: 6,
  name: "Midea Top Load Washing Machine",
  category: "Washing Machines",
  image: [mideatopload],
  description: "Efficient top load washing machine with powerful wash action",
  stock: "In Stock",
  variants: [
    { label: "7 KG", price: 285000 },
    { label: "8 KG", price: 320000 },
    { label: "10 KG", price: 365000 },
  ],
  specs: {
    Type: "Top Load",
    SpinSpeed: "700 RPM",
  },
},

// ================= REFRIGERATORS =================
{
  id: 7,
  name: "Midea Multi Door Refrigerator",
  category: "Refrigerators",
  image: [mideamultidoor],
  description: "Spacious multi-door refrigerator with advanced cooling",
  stock: "In Stock",
  variants: [
    { label: "470 Litres", price: 780000 },
    { label: "530 Litres", price: 890000 },
  ],
  specs: {
    Type: "Multi Door",
    Cooling: "Frost Free",
    Energy: "Inverter",
  },
},

{
  id: 8,
  name: "Midea Side By Side Refrigerator",
  category: "Refrigerators",
  image: [mideasbs],
  description: "Large capacity side-by-side refrigerator with digital control",
  stock: "Limited Stock",
  variants: [
    { label: "500 Litres", price: 820000 },
    { label: "600 Litres", price: 980000 },
  ],
  specs: {
    Type: "Side By Side",
    Cooling: "Frost Free",
    Control: "Digital",
  },
},

{
  id: 9,
  name: "Midea Top Mount Refrigerator",
  category: "Refrigerators",
  image: [mideatopmount],
  description: "Top freezer refrigerator with efficient cooling",
  stock: "In Stock",
  variants: [
    { label: "250 Litres", price: 360000 },
    { label: "300 Litres", price: 420000 },
  ],
  specs: {
    Type: "Top Mount",
    Cooling: "Frost Free",
  },
},

{
  id: 10,
  name: "Midea Single Door Refrigerator",
  category: "Refrigerators",
  image: [mideasingle],
  description: "Compact single door refrigerator for homes and offices",
  stock: "In Stock",
  variants: [
    { label: "150 Litres", price: 240000 },
    { label: "190 Litres", price: 280000 },
  ],
  specs: {
    Type: "Single Door",
    Cooling: "Direct Cool",
  },
},

// ================= GAS COOKERS =================
{
  id: 11,
  name: "Midea Gas Cooker",
  category: "Gas cookers", // ✅ FIXED
  image: [mideagascooker],
  description: "Durable gas cooker with efficient burners",
  stock: "In Stock",
  variants: [
    { label: "4 Burners", price: 285000 },
    { label: "5 Burners", price: 345000 },
  ],
  specs: {
    Fuel: "Gas",
    Oven: "Yes",
  },
},

{
  id: 12,
  name: "Midea 4 Burner + Electric Burner Cooker",
  category: "Gas cookers", // ✅ FIXED
  image: [mideahybridcooker],
  description: "Hybrid cooker with gas and electric burners",
  stock: "Limited Stock",
  variants: [
    { label: "4 Gas + 1 Electric", price: 395000 },
  ],
  specs: {
    Fuel: "Gas & Electric",
    Oven: "Built-in",
  },
},
// ================= OTHERS =================
{
  id: 13,
  name: "Midea Built-in Oven",
  category: "Others",
  image: [mideabuiltinoven],
  description: "Built-in electric oven with multiple cooking modes",
  stock: "In Stock",
  variants: [
    { label: "60 Litres", price: 420000 },
  ],
  specs: {
    Type: "Built-in",
    Control: "Digital",
  },
},

{
  id: 14,
  name: "Midea Microwave Oven",
  category: "Others",
  image: [mideamicrowave],
  description: "Microwave oven for quick and efficient cooking",
  stock: "In Stock",
  variants: [
    { label: "20 Litres", price: 120000 },
    { label: "25 Litres", price: 165000 },
  ],
  specs: {
    Control: "Manual",
  },
},

{
  id: 15,
  name: "Midea Digital Microwave (Silver)",
  category: "Others",
  image: [mideadigitalmicro],
  description: "Digital microwave oven with preset cooking programs",
  stock: "In Stock",
  variants: [
    { label: "25 Litres", price: 195000 },
  ],
  specs: {
    Control: "Digital",
    Color: "Silver",
  },
},

{
  id: 16,
  name: "Midea Gas Hob",
  category: "Others",
  image: [mideagashob],
  description: "Built-in gas hob with strong flame control",
  stock: "In Stock",
  variants: [
    { label: "2 Burners", price: 165000 },
    { label: "3 Burners", price: 215000 },
  ],
  specs: {
    Type: "Built-in",
    Ignition: "Auto",
  },
},

{
  id: 17,
  name: "Midea Air Fryer",
  category: "Others",
  image: [mideaairfryer],
  description: "Oil-free air fryer for healthy cooking",
  stock: "In Stock",
  variants: [
    { label: "4 Litres", price: 95000 },
    { label: "5 Litres", price: 125000 },
  ],
  specs: {
    Control: "Digital",
  },
},

{
  id: 18,
  name: "Midea Electric Kettle",
  category: "Others",
  image: [mideakettle],
  description: "Fast boiling electric kettle",
  stock: "In Stock",
  variants: [
    { label: "1.7 Litres", price: 38000 },
  ],
  specs: {
    Power: "2200W",
  },
},

{
  id: 19,
  name: "Midea Blender",
  category: "Others",
  image: [mideablender],
  description: "Powerful blender for home use",
  stock: "In Stock",
  variants: [
    { label: "1.5 Litres", price: 65000 },
  ],
  specs: {
    Power: "600W",
  },
},

{
  id: 20,
  name: "Midea Standing Fan",
  category: "Others",
  image: [mideafan],
  description: "Durable standing fan with adjustable height",
  stock: "In Stock",
  variants: [
    { label: "Normal", price: 48000 },
    { label: "Rechargeable", price: 75000 },
  ],
  specs: {
    BladeSize: "18 Inches",
  },
},

{
  id: 21,
  name: "Midea Water Dispenser",
  category: "Others",
  image: [mideawater],
  description: "Hot and cold water dispenser",
  stock: "In Stock",
  variants: [
    { label: "Hot & Cold", price: 135000 },
  ],
  specs: {
    Cooling: "Compressor",
  },
},

];


const categories = [
  "All",
  "Air Conditioners",
  "Refrigerators",
  "Washing Machines",
  "Gas cookers",
  "Others",
];

const Midea = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedVariant, setSelectedVariant] = useState(null);

  // ✅ Store per-product variant state safely
  const [variantMap, setVariantMap] = useState({});

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

  const handleVariantChange = (productId, variant) => {
    setVariantMap((prev) => ({
      ...prev,
      [productId]: variant,
    }));
  };

  return (
    <section className="min-h-screen bg-slate-900 text-white">

      {/* ================= HERO ================= */}
      <div className="py-24 text-center">
        <motion.img
          src={mideaLogo}
          alt="Midea"
          className="mx-auto w-44 mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        />
        <h1 className="text-4xl md:text-5xl font-bold">Midea Electronics</h1>
        <p className="text-gray-400 mt-2">Innovation • Performance • Value</p>
      </div>

      {/* ================= FILTER ================= */}
      <div className="flex flex-wrap gap-4 justify-center mb-12">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-5 py-2 rounded-full border ${
              activeCategory === cat
                ? "bg-blue-600 border-blue-600"
                : "border-gray-600 hover:bg-white/10"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* ================= PRODUCTS ================= */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 pb-24">
        {filteredProducts.map((product, index) => {
          const variant =
            variantMap[product.id] || product.variants[0];

          return (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-slate-800/60 rounded-2xl p-5 border border-slate-700 cursor-pointer"
              onClick={() => {
                setSelectedProduct(product);
                setSelectedVariant(variant);
              }}
            >
              {/* ✅ FIXED IMAGE */}
              <img
                src={product.image[0]}
                alt={product.name}
                className="w-full h-48 object-cover rounded-xl mb-4"
              />

              <h3 className="text-lg font-semibold">{product.name}</h3>
              <p className="text-sm text-gray-400">{product.category}</p>

              <select
                className="mt-3 w-full bg-slate-700 rounded-lg px-3 py-2"
                value={variant.label}
                onClick={(e) => e.stopPropagation()}
                onChange={(e) =>
                  handleVariantChange(
                    product.id,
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

              <p className="text-xl font-bold mt-3 text-emerald-400">
                ₦{variant.price.toLocaleString()}
              </p>
            </motion.div>
          );
        })}
      </div>

      {/* ================= MODAL ================= */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          variant={selectedVariant}
          onClose={() => {
            setSelectedProduct(null);
            setSelectedVariant(null);
          }}
        />
      )}
    </section>
  );
};

export default Midea;
