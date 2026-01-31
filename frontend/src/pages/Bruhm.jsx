import React, { useState } from "react";
import { motion } from "framer-motion";
import bruhmLogo from "../assets/bruhm.webp";
import ProductModal from "../components/ProductModal";
import bruhmACInverter from "../assets/WhatsApp Image 2026-01-03 at 21.37.50 (1).jpeg";
import bruhmACSplit from "../assets/WhatsApp Image 2026-01-03 at 21.37.50.jpeg";
import bruhmACFloor from "../assets/WhatsApp Image 2026-01-03 at 21.37.50 (4).jpeg";
import bruhmACCurtain from "../assets/WhatsApp Image 2026-01-03 at 21.37.51.jpeg";
import bruhmTVQled from "../assets/WhatsApp Image 2026-01-03 at 21.37.49.jpeg";
import bruhmTVFrameless from "../assets/WhatsApp Image 2026-01-03 at 21.37.49 (3).jpeg";
import bruhmTVMetalFrame from "../assets/WhatsApp Image 2026-01-03 at 21.37.49 (2).jpeg";
import bruhmTVThunder from "../assets/WhatsApp Image 2026-01-03 at 21.37.49 (1).jpeg";
import bruhmBuiltInHood from "../assets/WhatsApp Image 2026-01-03 at 21.37.48 (1).jpeg";
import bruhmBuiltInHob from "../assets/WhatsApp Image 2026-01-03 at 21.37.48.jpeg";
import bruhmGasCooker50x50 from "../assets/WhatsApp Image 2026-01-03 at 21.37.47 (1).jpeg";
import bruhmGasCooker60x60 from "../assets/WhatsApp Image 2026-01-03 at 21.37.47 (1).jpeg";
import bruhmGasCooker80x60 from "../assets/WhatsApp Image 2026-01-03 at 21.37.47 (2).jpeg";
import bruhmGasCooker90x60 from "../assets/WhatsApp Image 2026-01-03 at 21.37.47 (3).jpeg";
import bruhmMicrowaveGrill from "../assets/WhatsApp Image 2026-01-03 at 21.37.46 (3).jpeg";
import bruhmMicrowaveSolo from "../assets/WhatsApp Image 2026-01-03 at 21.37.46 (2).jpeg";
import bruhmMicrowaveConvection from "../assets/WhatsApp Image 2026-01-03 at 21.37.46 (3).jpeg";
import bruhmFridgeBeverage from "../assets/WhatsApp Image 2026-01-03 at 21.37.46 (1).jpeg";
import bruhmFridgeSideBySide from "../assets/WhatsApp Image 2026-01-03 at 21.37.45.jpeg";
import bruhmFridgeSingledoor from "../assets/WhatsApp Image 2026-01-03 at 21.37.45 (3).jpeg";
import bruhmFridgeMultidoor from "../assets/WhatsApp Image 2026-01-03 at 21.37.45 (1).jpeg";
import bruhmFridgeTopmount from "../assets/WhatsApp Image 2026-01-03 at 21.37.44 (2).jpeg";
import bruhmFreezerSingle from "../assets/WhatsApp Image 2026-01-03 at 21.37.42 (2).jpeg";
import bruhmFreezerUpright from "../assets/WhatsApp Image 2026-01-03 at 21.37.42 (1).jpeg";
import bruhmFreezerShowcase from "../assets/WhatsApp Image 2026-01-03 at 21.37.44.jpeg";
import bruhmFreezerGlassdoor from "../assets/WhatsApp Image 2026-01-03 at 21.37.44 (1).jpeg";
import bruhmFreezerDoubledoor from "../assets/WhatsApp Image 2026-01-03 at 21.37.43.jpeg";
import bruhmWasherFront from "../assets/WhatsApp Image 2026-01-03 at 21.37.42.jpeg";
import bruhmWasherTop from "../assets/WhatsApp Image 2026-01-03 at 22.19.11 (2).jpeg";
import bruhmWasherTwin from "../assets/WhatsApp Image 2026-01-03 at 22.19.11 (3).jpeg";
import bruhmAirFryer from "../assets/WhatsApp Image 2026-01-03 at 22.19.09 (1).jpeg";
import bruhmKettle from "../assets/WhatsApp Image 2026-01-03 at 22.19.09 (3).jpeg";
import bruhmStandingFan from "../assets/WhatsApp Image 2026-01-03 at 22.19.11.jpeg";
import bruhmIron from "../assets/WhatsApp Image 2026-01-03 at 22.19.10.jpeg";
import bruhmblender from "../assets/WhatsApp Image 2026-01-03 at 22.19.09 (2).jpeg";
import bruhmWaterDispenser from "../assets/WhatsApp Image 2026-01-03 at 22.19.08 (1).jpeg";
import bruhmWaterHeater from "../assets/WhatsApp Image 2026-01-03 at 22.19.08.jpeg";


 const products = [
{
  id: 102,
  name: "Bruhm Showcase Freezer",
  category: "Freezers",
  image: [bruhmFreezerShowcase],
  description: "Commercial showcase freezer with clear glass display",
  stock: "In Stock",
  variants: [
    { label: "300 Litres", price: 520000 },
    { label: "400 Litres", price: 610000 },
  ],
  specs: { Type: "Showcase", Warranty: "2 Years" },
},

{
  id: 103,
  name: "Bruhm Glass Door Freezer",
  category: "Freezers",
  image: [bruhmFreezerGlassdoor],
  description: "Energy efficient glass door freezer for homes and stores",
  stock: "In Stock",
  variants: [
    { label: "250 Litres", price: 470000 },
    { label: "350 Litres", price: 560000 },
  ],
  specs: { Door: "Glass", Warranty: "2 Years" },
},

{
  id: 104,
  name: "Bruhm Double Door Freezer",
  category: "Freezers",
  image: [bruhmFreezerDoubledoor],
  description: "Spacious double door freezer with fast cooling technology",
  stock: "In Stock",
  variants: [
    { label: "400 Litres", price: 650000 },
    { label: "500 Litres", price: 740000 },
  ],
  specs: { Door: "Double", Warranty: "2 Years" },
},

{
  id: 105,
  name: "Bruhm Single Door Refrigerator",
  category: "Refrigerators",
  image: [bruhmFridgeSingledoor],
  description: "Compact single door fridge ideal for small spaces",
  stock: "In Stock",
  variants: [
    { label: "120 Litres", price: 260000 },
    { label: "170 Litres", price: 310000 },
  ],
  specs: { Door: "Single", Warranty: "2 Years" },
},

{
  id: 106,
  name: "Bruhm Multi Door Refrigerator",
  category: "Refrigerators",
  image: [bruhmFridgeMultidoor],
  description: "Modern multi door refrigerator with large storage capacity",
  stock: "In Stock",
  variants: [
    { label: "420 Litres", price: 780000 },
    { label: "520 Litres", price: 890000 },
  ],
  specs: { Door: "Multi", Warranty: "2 Years" },
},

{
  id: 107,
  name: "Bruhm Top Mount Refrigerator",
  category: "Refrigerators",
  image: [bruhmFridgeTopmount],
  description: "Top mount fridge with efficient cooling and low power usage",
  stock: "In Stock",
  variants: [
    { label: "250 Litres", price: 420000 },
    { label: "300 Litres", price: 480000 },
  ],
  specs: { Freezer: "Top Mount", Warranty: "2 Years" },
},

{
  id: 108,
  name: "Bruhm Electric Blender",
  category: "Small Appliances",
  image: [bruhmblender],
  description: "Durable electric blender with powerful motor",
  stock: "In Stock",
  variants: [
    { label: "1.5 Litres", price: 65000 },
    { label: "2.0 Litres", price: 85000 },
  ],
  specs: { Power: "800W", Warranty: "1 Year" },
},


{
  id: 101,
  name: "Bruhm Split Inverter AC",
  category: "Air Conditioners",
  image: [bruhmACInverter],
  description: "Energy saving inverter split AC",
  stock: "In Stock",
  variants: [
    { label: "1.5 HP", price: 420000 },
    { label: "2 HP", price: 510000 },
    { label: "3 HP", price: 640000 },
  ],
  specs: { Energy: "Inverter", Warranty: "2 Years" },
},

{
  id: 102,
  name: "Bruhm Split AC",
  category: "Air Conditioners",
  image: [bruhmACSplit],
  description: "Standard non-inverter split AC",
  stock: "In Stock",
  variants: [
    { label: "1.0 HP", price: 310000 },
    { label: "1.5 HP", price: 360000 },
    { label: "2.0 HP", price: 450000 },
  ],
  specs: { Energy: "Non-Inverter", Warranty: "2 Years" },
},

{
  id: 103,
  name: "Bruhm Floor Standing AC",
  category: "Air Conditioners",
  image: [bruhmACFloor],
  description: "Powerful floor standing AC",
  stock: "In Stock",
  variants: [
    { label: "3 HP", price: 780000 },
    { label: "5 HP", price: 1150000 },
  ],
  specs: { Type: "Floor Standing", Warranty: "2 Years" },
},

{
  id: 104,
  name: "Bruhm Air Curtain AC",
  category: "Air Conditioners",
  image: [bruhmACCurtain],
  description: "Commercial air curtain AC",
  stock: "In Stock",
  variants: [
    { label: "90 cm", price: 350000 },
    { label: "120 cm", price: 420000 },
    { label: "150 cm", price: 480000 },
  ],
  specs: { Usage: "Commercial", Warranty: "1 Year" },
},

/* ================= TELEVISIONS ================= */

{
  id: 201,
  name: "Bruhm QLED Web Smart TV",
  category: "Televisions",
  image: [bruhmTVQled],
  description: "QLED smart TV with web OS",
  stock: "In Stock",
  variants: [
    { label: "43 Inches", price: 295000 },
    { label: "50 Inches", price: 365000 },
    { label: "55 Inches", price: 435000 },
  ],
  specs: { Resolution: "4K UHD", Warranty: "2 Years" },
},

{
  id: 202,
  name: "Bruhm Frameless UHD Smart Google TV",
  category: "Televisions",
  image: [bruhmTVFrameless],
  description: "Official Google frameless UHD TV",
  stock: "In Stock",
  variants: [
    { label: "43 Inches", price: 285000 },
    { label: "50 Inches", price: 350000 },
    { label: "55 Inches", price: 420000 },
    { label: "65 Inches", price: 550000 },
  ],
  specs: { OS: "Google TV", Warranty: "2 Years" },
},

{
  id: 203,
  name: "Bruhm Metal Frame UHD Smart Google TV",
  category: "Televisions",
  image: [bruhmTVMetalFrame],
  description: "Premium metal frame UHD TV",
  stock: "In Stock",
  variants: [
    { label: "55 Inches", price: 480000 },
    { label: "65 Inches", price: 620000 },
  ],
  specs: { Design: "Metal Frame", Warranty: "2 Years" },
},

{
  id: 204,
  name: "Bruhm Thunder Box Speaker TV",
  category: "Televisions",
  image: [bruhmTVThunder],
  description: "Built-in thunder box speaker TV",
  stock: "In Stock",
  variants: [
    { label: "43 Inches", price: 310000 },
    { label: "50 Inches", price: 380000 },
  ],
  specs: { Sound: "Thunder Box", Warranty: "2 Years" },
},

/* ================= BUILT-IN ================= */

{
  id: 206,
  name: "Bruhm Built-in Hood",
  category: "Built-in Appliances",
  image: [bruhmBuiltInHood],
  description: "Modern built-in kitchen hood",
  stock: "In Stock",
  variants: [
    { label: "60 cm", price: 210000 },
    { label: "90 cm", price: 290000 },
  ],
  specs: { Installation: "Built-in", Warranty: "2 Years" },
},

{
  id: 207,
  name: "Bruhm Built-in Hob",
  category: "Built-in Appliances",
  image: [bruhmBuiltInHob],
  description: "Modern built-in gas hob",
  stock: "In Stock",
  variants: [
    { label: "60 x 60", price: 210000 },
    { label: "90 x 60", price: 290000 },
  ],
  specs: { Installation: "Built-in", Warranty: "2 Years" },
},

/* ================= GAS COOKERS ================= */

{
  id: 302,
  name: "Bruhm Gas Cooker 50 x 50",
  category: "Gas Cookers",
  image: [bruhmGasCooker50x50],
  description: "Compact gas cooker with oven",
  stock: "In Stock",
  variants: [
    { label: "4 Burners", price: 260000 },
    { label: "5 Burners", price: 295000 },
    { label: "4 Gas + 1 Electric", price: 325000 },
  ],
  specs: { Size: "50 x 50", Warranty: "2 Years" },
},

{
  id: 303,
  name: "Bruhm Gas Cooker 60 x 60",
  category: "Gas Cookers",
  image: [bruhmGasCooker60x60],
  description: "Standard size gas cooker",
  stock: "In Stock",
  variants: [
    { label: "4 Burners", price: 310000 },
    { label: "5 Burners", price: 350000 },
    { label: "4 Gas + 1 Electric", price: 385000 },
  ],
  specs: { Size: "60 x 60", Warranty: "2 Years" },
},

{
  id: 304,
  name: "Bruhm Gas Cooker 80 x 60",
  category: "Gas Cookers",
  image: [bruhmGasCooker80x60],
  description: "Large capacity gas cooker",
  stock: "In Stock",
  variants: [
    { label: "5 Burners", price: 390000 },
    { label: "4 Gas + 1 Electric", price: 420000 },
  ],
  specs: { Size: "80 x 60", Warranty: "2 Years" },
},

{
  id: 305,
  name: "Bruhm Gas Cooker 90 x 60",
  category: "Gas Cookers",
  image: [bruhmGasCooker90x60],
  description: "Extra-large gas cooker",
  stock: "In Stock",
  variants: [
    { label: "5 Burners", price: 410000 },
    { label: "4 Gas + 1 Electric", price: 450000 },
  ],
  specs: { Size: "90 x 60", Warranty: "2 Years" },
},

/* ================= MICROWAVES ================= */

{
  id: 401,
  name: "Bruhm Solo Microwave",
  category: "Microwaves",
  image: [bruhmMicrowaveSolo],
  description: "Solo microwave oven",
  stock: "In Stock",
  variants: [
    { label: "20 Litres", price: 85000 },
    { label: "25 Litres", price: 98000 },
  ],
  specs: { Type: "Solo", Warranty: "1 Year" },
},

{
  id: 402,
  name: "Bruhm Grill Microwave",
  category: "Microwaves",
  image: [bruhmMicrowaveGrill],
  description: "Grill microwave oven",
  stock: "In Stock",
  variants: [
    { label: "25 Litres", price: 125000 },
    { label: "30 Litres", price: 145000 },
  ],
  specs: { Type: "Grill", Warranty: "1 Year" },
},

{
  id: 403,
  name: "Bruhm Convection Microwave",
  category: "Microwaves",
  image: [bruhmMicrowaveConvection],
  description: "Convection microwave oven",
  stock: "In Stock",
  variants: [
    { label: "30 Litres", price: 165000 },
  ],
  specs: { Type: "Convection", Warranty: "1 Year" },
},

/* ================= REFRIGERATORS ================= */

{
  id: 501,
  name: "Bruhm Beverage Cooler",
  category: "Refrigerators",
  image: [bruhmFridgeBeverage],
  description: "Commercial beverage cooler",
  stock: "In Stock",
  variants: [
    { label: "150 Litres", price: 230000 },
    { label: "250 Litres", price: 320000 },
  ],
  specs: { Cooling: "Defrost", Warranty: "2 Years" },
},

{
  id: 502,
  name: "Bruhm No Frost Side by Side Refrigerator",
  category: "Refrigerators",
  image: [bruhmFridgeSideBySide],
  description: "Large capacity refrigerator",
  stock: "In Stock",
  variants: [
    { label: "500 Litres", price: 520000 },
    { label: "600 Litres", price: 610000 },
  ],
  specs: { Cooling: "No Frost", Warranty: "2 Years" },
},

/* ================= FREEZERS ================= */

{
  id: 601,
  name: "Bruhm Single Door Freezer",
  category: "Freezers",
  image: [bruhmFreezerSingle],
  description: "Fast freezing freezer",
  stock: "In Stock",
  variants: [
    { label: "150 Litres", price: 210000 },
  ],
  specs: { Warranty: "2 Years" },
},

{
  id: 602,
  name: "Bruhm Upright Freezer",
  category: "Freezers",
  image: [bruhmFreezerUpright],
  description: "Upright freezer with shelves",
  stock: "In Stock",
  variants: [
    { label: "250 Litres", price: 380000 },
  ],
  specs: { Warranty: "2 Years" },
},

/* ================= WASHING MACHINES ================= */

{
  id: 701,
  name: "Bruhm Front Load Washing Machine",
  category: "Washing Machines",
  image: [bruhmWasherFront],
  description: "Efficient front load washer",
  stock: "In Stock",
  variants: [
    { label: "8 KG", price: 260000 },
    { label: "10 KG", price: 280000 },
  ],
  specs: { Warranty: "2 Years" },
},

{
  id: 702,
  name: "Bruhm Top Load Washing Machine",
  category: "Washing Machines",
  image: [bruhmWasherTop],
  description: "Top load automatic washer",
  stock: "In Stock",
  variants: [
    { label: "8 KG", price: 190000 },
    { label: "10 KG", price: 215000 },
  ],
  specs: { Warranty: "2 Years" },
},

{
  id: 703,
  name: "Bruhm Twin Tub Washing Machine",
  category: "Washing Machines",
  image: [bruhmWasherTwin],
  description: "Twin tub washing machine",
  stock: "In Stock",
  variants: [
    { label: "12 KG", price: 230000 },
  ],
  specs: { Warranty: "2 Years" },
},

/* ================= SMALL APPLIANCES ================= */

{
  id: 801,
  name: "Bruhm Air Fryer",
  category: "others",
  image: [bruhmAirFryer],
  description: "Healthy oil-free cooking",
  stock: "In Stock",
  variants: [
    { label: "5 Litres", price: 75000 },
    { label: "7 Litres", price: 95000 },
  ],
  specs: { Warranty: "1 Year" },
},

{
  id: 802,
  name: "Bruhm Electric Kettle",
  category: "others",
  image: [bruhmKettle],
  description: "Fast boiling electric kettle",
  stock: "In Stock",
  variants: [
    { label: "1.7 Litres", price: 28000 },
  ],
  specs: { Warranty: "1 Year" },
},

{
  id: 803,
  name: "Bruhm Standing Fan",
  category: "others",
  image: [bruhmStandingFan],
  description: "Durable standing fan",
  stock: "In Stock",
  variants: [
    { label: "Rechargeable", price: 65000 },
    { label: "Non-Rechargeable", price: 45000 },
  ],
  specs: { Warranty: "1 Year" },
},

{
  id: 803,
  name: "Bruhm Iron ",
  category: "others",
  image: [bruhmIron],
  description: "Durable standing fan",
  stock: "In Stock",
  variants: [
    { label: "Rechargeable", price: 65000 },
    { label: "Non-Rechargeable", price: 45000 },
  ],
  specs: { Warranty: "1 Year" },
},

/* ================= WATER APPLIANCES ================= */

{
  id: 901,
  name: "Bruhm Water Dispenser",
  category: "Water Appliances",
  image: [bruhmWaterDispenser],
  description: "Hot & cold water dispenser",
  stock: "In Stock",
  variants: [
    { label: "Table Top", price: 65000 },
    { label: "Standing Hot & Cold", price: 115000 },
  ],
  specs: { Warranty: "1 Year" },
},

{
  id: 902,
  name: "Bruhm Water Heater",
  category: "Water Appliances",
  image: [bruhmWaterHeater],
  description: "Electric water heater",
  stock: "In Stock",
  variants: [
    { label: "30 Litres", price: 98000 },
    { label: "50 Litres", price: 125000 },
  ],
  specs: { Warranty: "1 Year" },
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

const Bruhm = () => {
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
          src={bruhmLogo}
          alt="Midea"
          className="mx-auto w-44 mb-6"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
        />
        <h1 className="text-4xl md:text-5xl font-bold">Bruhm</h1>
        <p className="text-gray-400 mt-2"> Reliable • Energy Efficient • Affordable
</p>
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

export default Bruhm;
