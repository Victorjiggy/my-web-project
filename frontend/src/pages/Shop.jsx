import React, { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "react-router-dom";
import Shophero from "../components/Shophero";
import SidebarFilters from "../components/SidebarFilters";
import ProductGrid from "../components/ProductGrid";

const useQuery = () => {
  return new URLSearchParams(useLocation().search);
};

const Shop = () => {
  const query = useQuery();
  const searchQuery = query.get("search") || "";

  const [filters, setFilters] = useState({
    category: "All",
    brands: [],
    maxPrice: 1500000,
  });

  return (
    <div className="max-w-8xl">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Shophero />
      </motion.div>

      <motion.main className="max-w-7xl mx-auto px-4 py-10 grid grid-cols-1 lg:grid-cols-4 gap-8">
        <SidebarFilters filters={filters} setFilters={setFilters} />

        <ProductGrid 
          filters={filters}
          searchQuery={searchQuery}
        />
      </motion.main>
    </div>
  );
};

export default Shop;
