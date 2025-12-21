import React, { useState } from "react";
import { FaHeart, FaWhatsapp, FaPhoneAlt, FaTimes, FaStar } from "react-icons/fa";

const ProductCard = ({ product }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const phoneNumber = "2348012345678";

  const handleWhatsAppOrder = () => {
    const message = `Hello! I’d like to order this product:\n\n🛍️ *${product.name}*\n💰 Price: ₦${product.price?.toLocaleString() || "N/A"}\n\nPlease confirm availability.`;
    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/${phoneNumber}?text=${encodedMessage}`, "_blank");
  };

  const handleCallNow = () => {
    window.location.href = `tel:${phoneNumber}`;
  };

  const productImage = Array.isArray(product.img) ? product.img[0] : product.img || "/images/placeholder.jpg";
  const specs = product.specs || {};
  const rating = product.rating || 0;
  const stock = product.stock || "Unavailable";
  const price = product.price != null ? `₦${product.price.toLocaleString()}` : "Price N/A";

  return (
    <>
      {/* Product Card */}
      <div
        className="bg-white rounded-lg shadow hover:-translate-y-1 transition-transform p-4 relative cursor-pointer"
        onClick={() => setIsModalOpen(true)}
      >
        <img
          src={productImage}
          alt={product.name}
          className="w-full h-48 object-cover rounded-md"
        />
        <h3 className="mt-3 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">{product.name}</h3>
        <p className="text-blue-400 mb-4">{price}</p>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-md z-50 flex items-center justify-center px-4">
          <div className="relative w-full max-w-6xl bg-[#0b0b0b] rounded-2xl shadow-2xl overflow-hidden max-h-[95vh]">
            {/* Close Button */}
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 z-50 bg-black/60 hover:bg-red-600 p-2 rounded-full transition"
            >
              <FaTimes size={20} className="text-white" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 overflow-y-auto max-h-[95vh]">
              {/* LEFT – IMAGE + ACTIONS */}
              <div className="p-6">
                <img
                  src={productImage}
                  alt={product.name}
                  className="w-full h-[320px] md:h-[420px] object-cover rounded-xl shadow-lg"
                />
                <div className="mt-6 grid grid-cols-2 gap-4 sticky bottom-4">
                  <button
                    onClick={handleWhatsAppOrder}
                    className="bg-green-500 hover:bg-white hover:text-black hover:border border-black py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
                  >
                    <FaWhatsapp /> WhatsApp
                  </button>

                  <button
                    onClick={handleCallNow}
                    className="bg-blue-500 hover:bg-blue-400 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold text-white transition"
                  >
                    <FaPhoneAlt /> Call Now
                  </button>
                </div>
              </div>

              {/* RIGHT – DETAILS */}
              <div className="p-6 text-white">
                <h2 className="text-3xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                  {product.name}
                </h2>

                <div className="flex flex-wrap items-center gap-4 mt-3">
                  <span className="px-4 py-1 rounded-full text-sm bg-gray-800 text-green-400">
                    {product.category || "Uncategorized"}
                  </span>

                  <span className="flex items-center text-yellow-400 font-medium">
                    <FaStar className="mr-1" /> {rating}
                  </span>
                </div>

                <p className="mt-5 text-gray-300 leading-relaxed">
                  {product.description || "No description available."}
                </p>

                <p className="mt-3 font-semibold text-green-500">{stock}</p>

                <div className="mt-8">
                  <h3 className="text-xl font-bold mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
                    Specifications
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {Object.entries(specs).length > 0 ? (
                      Object.entries(specs).map(([key, value]) => (
                        <div
                          key={key}
                          className="bg-gray-900/70 rounded-lg p-4 border border-gray-800"
                        >
                          <p className="text-sm uppercase text-gray-400">{key}</p>
                          <p className="font-semibold text-white">{value}</p>
                        </div>
                      ))
                    ) : (
                      <p className="text-gray-400">No specifications available.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default ProductCard;
