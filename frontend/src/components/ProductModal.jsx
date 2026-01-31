import React, { useState, useEffect } from "react";
import { FaWhatsapp, FaPhoneAlt, FaTimes, FaStar } from "react-icons/fa";

const ProductModal = ({ product, onClose }) => {
  if (!product) return null;

  const phoneNumber = "2348012345678";

  // ✅ Handle variants (HP / KG / Litres)
  const hasVariants = Array.isArray(product.variants);
  const [selectedVariant, setSelectedVariant] = useState(
    hasVariants ? product.variants[0] : null
  );

  // Reset variant when product changes
  useEffect(() => {
    if (hasVariants) {
      setSelectedVariant(product.variants[0]);
    }
  }, [product]);

  const handleWhatsApp = () => {
    const message = `
Hello! I’d like to order:

🛍️ *${product.name}*
📦 Option: ${selectedVariant?.label || "N/A"}
💰 Price: ₦${selectedVariant?.price?.toLocaleString()}
    `.trim();

    window.open(
      `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`,
      "_blank"
    );
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center px-4">
      <div className="relative w-full max-w-6xl bg-[#0b0b0b] rounded-2xl shadow-2xl overflow-hidden max-h-[95vh]">

        {/* Close */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-black/60 hover:bg-red-600 p-2 rounded-full z-10"
        >
          <FaTimes className="text-white" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 overflow-y-auto max-h-[95vh]">

          {/* LEFT */}
          <div className="p-6">
            <img
              src={product.image || product.img}
              alt={product.name}
              className="w-full h-[420px] object-cover rounded-xl"
            />

            <div className="mt-6 grid grid-cols-2 gap-4">
              <button
                onClick={handleWhatsApp}
                className="bg-green-500 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold hover:opacity-90"
              >
                <FaWhatsapp /> WhatsApp
              </button>

              <a
                href={`tel:${phoneNumber}`}
                className="bg-blue-500 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold hover:opacity-90"
              >
                <FaPhoneAlt /> Call Now
              </a>
            </div>
          </div>

          {/* RIGHT */}
          <div className="p-6 text-white">
            <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
              {product.name}
            </h2>

            <div className="flex items-center gap-4 mt-3">
              <span className="bg-gray-800 px-4 py-1 rounded-full text-sm">
                {product.category || "Uncategorized"}
              </span>

              {product.rating && (
                <span className="flex items-center text-yellow-400">
                  <FaStar className="mr-1" /> {product.rating}
                </span>
              )}
            </div>

            <p className="mt-5 text-gray-300">
              {product.description || "No description available."}
            </p>

            {/* ✅ VARIANT SELECTOR */}
            {hasVariants && (
              <div className="mt-6">
                <label className="text-sm text-gray-400 mb-2 block">
                  Select Option
                </label>

                <select
                  className="w-full bg-gray-900 border border-gray-700 rounded-lg px-4 py-3"
                  value={selectedVariant?.label}
                  onChange={(e) =>
                    setSelectedVariant(
                      product.variants.find(
                        (v) => v.label === e.target.value
                      )
                    )
                  }
                >
                  {product.variants.map((variant) => (
                    <option key={variant.label} value={variant.label}>
                      {variant.label}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {/* ✅ DYNAMIC PRICE */}
            {selectedVariant && (
              <p className="mt-6 text-3xl font-bold text-emerald-400">
                ₦{selectedVariant.price.toLocaleString()}
              </p>
            )}

            {product.stock && (
              <p className="mt-3 text-green-500 font-semibold">
                {product.stock}
              </p>
            )}

            {/* SPECS */}
            {product.specs && (
              <div className="mt-10">
                <h3 className="text-xl font-bold mb-4">
                  Specifications
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {Object.entries(product.specs).map(([key, value]) => (
                    <div
                      key={key}
                      className="bg-gray-900/70 rounded-lg p-4 border border-gray-800"
                    >
                      <p className="text-sm uppercase text-gray-400">
                        {key}
                      </p>
                      <p className="font-semibold text-white">
                        {value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default ProductModal;
