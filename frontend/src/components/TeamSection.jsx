import React, { useState } from "react";
import { motion } from "framer-motion";
import luxStore from "../assets/ChatGPT Image Aug 27, 2025, 02_56_39 AM.png";
import image from "../assets/Midea.webp";
import image1 from "../assets/bruhm.webp";
import image2 from "../assets/kenstar.webp";
import image3 from "../assets/aeon.jpg";
import image4 from "../assets/TAMASHI-300x300.webp";
import image5 from "../assets/royal.png";
import image6 from "../assets/samsung.png";
import image7 from "../assets/lg.png";
import image8 from "../assets/hisense.webp";

const brands = [
  image,
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
];

const TeamSection = () => {
  const [showMore, setShowMore] = useState(false);

  return (
  <section className="relative py-24 px-4  overflow-hidden">
    
    {/* MAIN CONTENT */}
    <div className="container mx-auto grid md:grid-cols-2 gap-14 items-center">
      
      {/* IMAGE WITH 3D EFFECT */}
      <motion.div
        whileHover={{ rotateY: -6, rotateX: 4, scale: 1.02 }}
        transition={{ type: "spring", stiffness: 200 }}
        className="flex justify-center"
        style={{ perspective: 1000 }}
      >
        <div className="relative rounded-2xl overflow-hidden shadow-2xl">
          <img
            src={luxStore}
            alt="Our Workshop"
            className="w-full max-w-md sm:max-w-lg md:max-w-full object-cover"
          />

          {/* Glow */}
          <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/20 to-purple-500/20" />
        </div>
      </motion.div>

      {/* TEXT */}
       <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7 }}
      viewport={{ once: true }}
    >
      <h2 className="text-3xl sm:text-4xl md:text-5xl mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        Mr. Jude Chukwuemeka <br />(OWNER)
      </h2>

      {/* Paragraph 1 */}
      <p className="text-gray-700 text-base sm:text-lg mb-4">
        Mr. Jude Chukwuemeka is the founder and owner of Jamvacc Electronic, a
        leading electronics distribution company known for reliability, quality,
        and excellence in service. Through vision, hard work, and consistency,
        Mr. Chukwuemeka has built Jamvacc Electronic into the number one
        distributor of a wide range of electronics.
      </p>

      {/* Paragraph 2 */}
      <p className="text-gray-700 text-base sm:text-lg mb-4">
        Driven by a passion for innovation and customer satisfaction, Mr.
        Chukwuemeka established Jamvacc Electronic with the goal of making
        high-quality electronics accessible and affordable. Under his leadership,
        the company has grown steadily, earning a strong reputation for trust and
        dependability.
      </p>

      {/* Hidden content */}
      {showMore && (
        <>
          <p className="text-gray-700 text-base sm:text-lg mb-4">
            Beyond his professional achievements, Mr. Jude Chukwuemeka is a
            devoted family man. He is happily married to his wife, Mrs. Alice
            Chukwuemeka, and together they are blessed with four children. His
            family remains a strong source of inspiration and support.
          </p>

          <p className="text-gray-700 text-base sm:text-lg">
            Today, Jamvacc Electronic continues to expand its reach, partnering
            with top electronics brands and setting industry standards in
            distribution and customer service. Mr. Jude Chukwuemeka remains
            committed to growth and innovation.
          </p>
        </>
      )}

      {/* Toggle Button */}
      <button
        onClick={() => setShowMore(!showMore)}
        className="mt-4 text-blue-600 font-semibold hover:underline"
      >
        {showMore ? "See less" : "See more"}
      </button>
    </motion.div>
    </div>

    {/* BRANDS SECTION */}
    <div className="mt-24 px-6">
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="text-3xl text-center text-3xl sm:text-4xl md:text-5xl bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent mb-12"
      >
        Trusted Brands
      </motion.h2>

      <div className="flex gap-8 overflow-x-auto py-8 
  scrollbar-none [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {brands.map((brand, index) => (
          <motion.div
            key={index}
            whileHover={{ y: -12, rotateY: 10, rotateX: 6, scale: 1.05 }}
            transition={{ type: "spring", stiffness: 260 }}
            className="relative flex-shrink-0 w-52 h-36 bg-white/80 backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl flex items-center justify-center cursor-pointer"
            style={{ perspective: 1000 }}
          >
            <img
              src={brand}
              alt={`Brand ${index + 1}`}
              className="max-h-[70%] max-w-[80%] object-contain"
            />

            {/* Glow */}
            <motion.div
              className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/30 to-gray-200/30 blur-xl -z-10"
              animate={{ opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity }}
            />
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
};

export default TeamSection;
