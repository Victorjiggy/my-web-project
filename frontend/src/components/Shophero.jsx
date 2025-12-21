import React from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

function Shophero() {
  return (
    <section className="relative w-full min-h-screen bg-black flex items-center pt-14">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col md:flex-row items-center gap-12">

          {/* Text Section */}
          <div className="w-full md:w-1/2 text-center md:text-left">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
              bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent">
              Exclusive Deals Available
            </h1>

            <p className="mt-4 text-base sm:text-lg text-gray-300">
              Upgrade the lifestyle.
            </p>

            <a href="#products" className="inline-block mt-6">
              <button className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600
                text-white rounded-full flex items-center gap-2 shadow-lg shadow-blue-500/30">
                View Shop
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </a>
          </div>

          {/* Cards Section */}
          <div className="w-full md:w-1/2 flex justify-center">
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
              className="grid grid-cols-2 gap-4 sm:gap-6"
            >
              {[
                { name: "TVs", icon: "📺", color: "from-blue-500 to-cyan-500" },
                { name: "Fridges", icon: "❄️", color: "from-purple-500 to-pink-500" },
                { name: "AC Units", icon: "🌬️", color: "from-green-500 to-emerald-500" },
                { name: "Washers", icon: "🌀", color: "from-orange-500 to-red-500" },
              ].map((item, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -8, rotateY: 8, rotateX: 8, scale: 1.03 }}
                  transition={{ type: "spring", stiffness: 250 }}
                  className="relative cursor-pointer"
                  style={{ perspective: 1000 }}
                >
                  <div
                    className={`w-30 sm:w-40 md:w-48 p-4 sm:p-6
                    bg-gradient-to-br ${item.color}
                     shadow-2xl`}
                  >
                    <div className="text-3xl sm:text-4xl mb-2">
                      {item.icon}
                    </div>
                    <div className="text-white text-sm sm:text-base font-medium">
                      {item.name}
                    </div>
                  </div>

                  {/* Glow */}
                  <motion.div
                    className={`absolute inset-0 bg-gradient-to-br ${item.color}
                    rounded-2xl blur-xl opacity-40 -z-10`}
                    animate={{ scale: [1, 1.05, 1] }}
                    transition={{ duration: 3, repeat: Infinity }}
                  />
                </motion.div>
              ))}
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Shophero;
