import React, { useState } from "react";
import { motion } from "framer-motion";
import ProductModal from "./ProductModal";

const ProductCard = ({ product }) => {
  const [selectedVariant, setSelectedVariant] = useState(
    product.variants?.[0] || null
  );
  const [open, setOpen] = useState(false);

  const image = product.image?.[0] || "/images/placeholder.jpg";

  return (
    <>
      {/* ================= PRODUCT CARD ================= */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-slate-500/60 rounded-2xl p-5 border border-slate-700 cursor-pointer hover:scale-[1.02] transition"
        onClick={() => setOpen(true)}
      >
        {/* Image */}
        <img
          src={image}
          alt={product.name}
          className="w-full h-48 object-cover rounded-xl mb-4"
        />

        {/* Name */}
        <h3 className="text-lg font-semibold text-white">
          {product.name}
        </h3>

        {/* Category */}
        <p className="text-sm text-blue-800">
          {product.category}
        </p>

        {/* Variant Selector */}
        {product.variants?.length > 0 && (
          <select
            className="mt-3 w-full bg-slate-700 rounded-lg px-3 py-2 text-white"
            value={selectedVariant?.label}
            onClick={(e) => e.stopPropagation()}
            onChange={(e) =>
              setSelectedVariant(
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
        )}

        {/* Price */}
        {selectedVariant && (
          <p className="text-xl font-bold mt-3 text-red-400">
            ₦{selectedVariant.price.toLocaleString()}
          </p>
        )}

        {/* Stock */}
        {product.stock && (
          <p className="text-sm mt-1 text-white">
            {product.stock}
          </p>
        )}
      </motion.div>

      {/* ================= MODAL ================= */}
      {open && (
        <ProductModal
          product={product}
          variant={selectedVariant}
          onClose={() => setOpen(false)}
        />
      )}
    </>
  );
};

export default ProductCard;
