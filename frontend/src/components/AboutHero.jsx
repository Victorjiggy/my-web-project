import React from "react";
import { motion } from "framer-motion";
import {
  Users,
  Target,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import image from "../assets/ChatGPT Image Aug 27, 2025, 02_56_39 AM.png";

const AboutHero = () => {
  const cards = [
    {
      title: "Who We Are",
      icon: Users,
      color: "from-blue-500 to-cyan-500",
    },
    {
      title: "Our Mission",
      icon: Target,
      color: "from-purple-500 to-pink-500",
    },
    {
      title: "Trusted Quality",
      icon: ShieldCheck,
      color: "from-green-500 to-emerald-500",
    },
    {
      title: "Our Vision",
      icon: Sparkles,
      color: "from-orange-500 to-red-500",
    },
  ];

  return (
    <section className="relative w-full min-h-screen bg-black overflow-hidden pt-24 flex items-center">
      
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-800/50 to-black" />

      <div className="relative z-10 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">

          {/* IMAGE SECTION */}
          <div className="flex justify-center md:justify-start">
            <motion.img
              src={image}
              alt="About Jamvaccine Electronics"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="w-full max-w-sm sm:max-w-md md:max-w-lg rounded-2xl shadow-2xl"
            />
          </div>

          {/* INFO CARDS */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
            className="grid grid-cols-2 gap-4 sm:gap-6"
          >
            {cards.map((card, index) => (
              <motion.div
                key={index}
                whileHover={{ y: -8, rotateY: 8, rotateX: 6, scale: 1.03 }}
                transition={{ type: "spring", stiffness: 220 }}
                className="relative cursor-pointer"
                style={{
                  perspective: "1000px",
                  transformStyle: "preserve-3d",
                }}
              >
                <div
                  className={`p-4 sm:p-6 rounded-2xl bg-gradient-to-br ${card.color} shadow-xl`}
                >
                  <card.icon className="w-8 h-8 sm:w-10 sm:h-10 text-white mb-3" />
                  <h3 className="text-white text-sm sm:text-lg font-semibold">
                    {card.title}
                  </h3>
                </div>

                {/* Glow */}
                <motion.div
                  className={`absolute inset-0 bg-gradient-to-br ${card.color} rounded-2xl blur-xl opacity-40 -z-10`}
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{
                    duration: 3,
                    repeat: Infinity,
                    delay: index * 0.25,
                  }}
                />
              </motion.div>
            ))}
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default AboutHero;
