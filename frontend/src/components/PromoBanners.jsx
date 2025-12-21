import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import {
  Tv,
  Snowflake,
  Wind,
  Microwave,
  WashingMachine,
  Thermometer,
} from "lucide-react";

const categories = [
  {
    id: 1,
    name: "Smart TVs",
    icon: Tv,
    description: "Latest 4K & 8K displays",
    gradient: "from-blue-500 to-cyan-500",
    products: "150+",
  },
  {
    id: 2,
    name: "Refrigerators",
    icon: Snowflake,
    description: "Energy-efficient cooling",
    gradient: "from-purple-500 to-pink-500",
    products: "200+",
  },
  {
    id: 3,
    name: "Air Conditioners",
    icon: Wind,
    description: "Smart climate control",
    gradient: "from-green-500 to-emerald-500",
    products: "120+",
  },
  {
    id: 4,
    name: "Gas Cookers",
    icon: Microwave,
    description: "Modern kitchen solutions",
    gradient: "from-orange-500 to-red-500",
    products: "80+",
  },
  {
    id: 5,
    name: "Washing Machines",
    icon: WashingMachine,
    description: "Advanced laundry tech",
    gradient: "from-indigo-500 to-purple-500",
    products: "140+",
  },
  {
    id: 6,
    name: "Freezers",
    icon: Thermometer,
    description: "Deep freeze technology",
    gradient: "from-cyan-500 to-blue-500",
    products: "90+",
  },
];

const PromoBanners = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 bg-white" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl bg-gradient-to-r from-red-500 via-purple-600 to-pink-700 bg-clip-text text-transparent mb-4">
            Explore Our Categories
          </h2>
          <p className="text-xl text-black">
            Premium appliances for every home
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -10, rotateY: 5, rotateX: 5 }}
              className="group relative cursor-pointer"
              style={{
                transformStyle: "preserve-3d",
                perspective: "1000px",
              }}
            >
              <div className="relative bg-slate-800/50 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 overflow-hidden h-full">
                {/* Gradient overlay */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${category.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-600`}
                />

                {/* Icon */}
                <motion.div
                  whileHover={{ rotate: 360, scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  className={`w-16 h-16 bg-gradient-to-br ${category.gradient} rounded-xl flex items-center justify-center mb-6`}
                >
                  <category.icon className="w-8 h-8 text-white" />
                </motion.div>

                <h3 className="text-2xl stroke-black bg-gradient-to-r from-purple-500 via-red-300 to-green-900 bg-clip-text text-transparent mb-2">
                  {category.name}
                </h3>
                <p className="text-gray-400 mb-4">
                  {category.description}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {category.products} Products
                  </span>
                </div>

                {/* 3D Glow */}
                <motion.div
                  className={`absolute -inset-1 bg-gradient-to-br ${category.gradient} rounded-2xl blur-xl opacity-0 group-hover:opacity-20 -z-10 transition-opacity duration-300`}
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PromoBanners;
