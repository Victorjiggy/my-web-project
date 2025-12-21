import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import luxStore from "../assets/ChatGPT Image Aug 27, 2025, 02_56_39 AM.png";

const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      ref={ref}
      className="py-24 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 " />

      <div className="relative z-10 max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        
        {/* TEXT */}
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-black"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl  mb-6 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            WHY JAMVACCELECTRONICS
          </h2>

          <p className="text-black text-base sm:text-lg leading-relaxed">
            🌟 <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Mission</span>
            <br />
            At Jamvaccelectronics, our mission is to deliver reliable, high-quality
            electronics that enhance everyday living. We aim to provide customers
            with trusted brands, competitive prices, and exceptional service,
            ensuring a smooth and satisfying shopping experience each time.
            <br /><br />

            🚀 <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Vision</span>
            <br />
            Our vision is to become one of the most dependable and customer-focused
            electronics retailers, known for innovation, integrity, and a wide
            selection of modern home and personal technology.
            <br /><br />

            🛒 <span className=" bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">Why Shop With Us?</span>
            <br />
            Top-Quality Products: We offer only authentic and carefully selected
            electronics from reputable brands.
            <br />
            Affordable Prices: Get premium technology without the premium price tag.
            <br />
            Excellent Customer Service: Our team is committed to guiding you before,
            during, and after your purchase.
            <br />
            Fast & Secure Shopping: Enjoy a reliable and secure shopping experience.
            <br />
            Wide Selection: From home appliances to personal gadgets, we have
            something for everyone.
          </p>
        </motion.div>

        {/* IMAGE (3D CARD) */}
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          whileHover={{ rotateY: 8, rotateX: 5, y: -10 }}
          className="relative group"
          style={{
            perspective: "1000px",
            transformStyle: "preserve-3d",
          }}
        >
          <div className="relative rounded-2xl overflow-hidden border border-slate-700/50 bg-slate-800/50 backdrop-blur-sm">
            <img
              src={luxStore}
              alt="Our Workshop"
              className="w-full h-full object-cover"
            />

            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Glow */}
          <div className="absolute -inset-1 bg-gradient-to-br from-blue-500 to-cyan-500 blur-xl opacity-0 group-hover:opacity-30 transition -z-10" />
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;
