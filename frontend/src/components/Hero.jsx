import React, { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { 
  ArrowRight,
  Compass,
  ShoppingBag,
  Crown,
  ShieldCheck,
  Zap, } from "lucide-react";
import videoBg2 from "../assets/pc.mp4";

const slides = [
  {
    title: "Higher Level Electronic Communication",
    subtitle: "New Technology",
    description:
      "Discover the latest electronics at unbeatable prices — designed for modern life.",
    link: "/shop",
  },
  {
    title: "Top Brands You Can Trust",
    subtitle: "Quality Electronics",
    description:
      "Featuring Midea, Bruhm, Genstar, and Etec for reliable and stylish gadgets.",
    video: videoBg2,
    link: "/shop",
  },
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [volume, setVolume] = useState(0.5);
  const videoRef = useRef(null);
  const slide = slides[currentSlide];

  useEffect(() => {
    if (!slide.video) {
      const timer = setTimeout(
        () => setCurrentSlide((prev) => (prev + 1) % slides.length),
        6000
      );
      return () => clearTimeout(timer);
    }
  }, [currentSlide]);

  const handleVideoEnd = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  return (
    <section className="relative w-full min-h-screen overflow-hidden bg-black pt-24 flex flex-col">
      {/* Animated Blobs */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ scale: [1, 1.2, 1], rotate: [0, 90, 0] }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-10 w-48 sm:w-72 h-48 sm:h-72 bg-blue-500/10 rounded-full blur-3xl"
        />
        <motion.div
          animate={{ scale: [1.2, 1, 1.2], rotate: [90, 0, 90] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-10 w-48 sm:w-72 h-48 sm:h-72 bg-purple-500/10 rounded-full blur-3xl"
        />
      </div>

      {/* Video */}
      {slide.video && (
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover opacity-40"
          src={slide.video}
          autoPlay
          muted={volume === 0}
          onEnded={handleVideoEnd}
        />
      )}

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-transparent z-0" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col flex-1 justify-center">
        {/* Badge */}
        <motion.div
          className="inline-flex items-center gap-2 px-4 py-2 bg-blue-500/20 border border-blue-500/30 rounded-full mb-4 mx-auto"
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.4 }}
        >
          <Zap className="w-4 h-4 text-blue-400" />
          <span className="text-blue-300 text-sm">{slide.subtitle}</span>
        </motion.div>

        {/* Title */}
        <motion.h1
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-white leading-tight mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {slide.title.split(" ").slice(0, 2).join(" ")}
          <br />
          <span className="bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            {slide.title.split(" ").slice(2).join(" ")}
          </span>
        </motion.h1>

        {/* Description */}
        <p className="text-sm sm:text-lg md:text-xl text-gray-300 max-w-3xl mx-auto mb-8">
          {slide.description}
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/shop"
            className="group px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full flex items-center gap-2 shadow-lg"
          >
            Shop Now
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </Link>

          <a href="#featuredproduct">
          <button className="px-6 py-3 bg-white/10 text-white rounded-full border border-white/20 hover:bg-white/20 transition">
            Explore
          </button>
          </a>
        </div>

        {/* Floating Cards */}
        {/* Floating Cards */}
          <div className="mt-14 mb-20">
  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
    {[
      {
        name: "Explore",
        icon: <Compass className="w-8 h-8 sm:w-10 sm:h-10" />,
        color: "from-blue-500 to-cyan-500",
      },
      {
        name: "Shop",
        icon: <ShoppingBag className="w-8 h-8 sm:w-10 sm:h-10" />,
        color: "from-green-500 to-emerald-500",
      },
      {
        name: "Exclusive",
        icon: <Crown className="w-8 h-8 sm:w-10 sm:h-10" />,
        color: "from-purple-500 to-pink-500",
      },
      {
        name: "Warranty",
        icon: <ShieldCheck className="w-8 h-8 sm:w-10 sm:h-10" />,
        color: "from-orange-500 to-red-500",
      },
    ].map((item, index) => (
      <motion.div
        key={index}
        whileHover={{ y: -8, rotateY: 6, rotateX: 6 }}
        className="relative"
        style={{ perspective: 1000 }}
      >
        <div
          className={`p-4 sm:p-6 bg-gradient-to-br ${item.color}
          rounded-2xl shadow-xl flex flex-col items-center justify-center
          text-white`}
        >
          {item.icon}
          <div className="mt-2 text-xs sm:text-base font-semibold">
            {item.name}
          </div>
        </div>
      </motion.div>
    ))}
  </div>
          </div>

      </div>

      {/* Volume Button */}
      {slide.video && (
        <button
          onClick={() => {
            const newVol = volume === 0 ? 0.5 : 0;
            setVolume(newVol);
            if (videoRef.current) videoRef.current.volume = newVol;
          }}
          className="absolute top-6 right-4 sm:right-6 bg-white/20 text-white px-4 py-2 rounded-full border border-white/30 z-20"
        >
          {volume === 0 ? "Unmute" : "Mute"}
        </button>
      )}
    </section>
  );
};

export default Hero;
