import React from "react";
import { motion } from "framer-motion";
import { ArrowRight, Zap} from "lucide-react";
import image from "../assets/luffy-transparent-background(1)-467x534_2e45382d.png";

const ContactHeader = () => {
  return (
    <section className="bg-black text-center py-16 px-4 pt-30 ">
      
      <div className="container mx-auto flex flex-col items-center">

        {/* Text Content */}

          <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full mb-4 mx-auto"
          
        >
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-blue-300 text-sm">Your opinion matters</span>
        </motion.div>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl 
              bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent">
              Get In Touch
            </h1>

        <p className="text-white text-base sm:text-lg mt-4">
          Send in exclusive messages to us
        </p>


        {/* Button */}
        <a href="#form" className="inline-block mt-6">
          <button className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600
            text-white rounded-full flex items-center gap-2 shadow-lg shadow-blue-500/30">
             Send Message
          <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </a>

        {/* Image */}
        <img
          src={image}
          alt="Contact"
          className="h-70 w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-lg object-contain mt-10"
        />
      </div>
    </section>
  );
};

export default ContactHeader;
