import React, { useEffect, useState, useMemo } from "react";
import axios from "axios";
import ProductCard from "./ProductCard";

const ProductGrid = ({ filters, searchQuery }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  // Reset page when filters change
  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery]);

  // ✅ FETCH FROM YOUR OWN BACKEND ONLY
  useEffect(() => {
  const fetchProducts = async () => {
    const res = await API.get("/products");
    setAllProducts(res.data);
  };

  fetchProducts();
}, []);


  // ✅ FILTERING (category + brand + price + search)
  const filteredProducts = useMemo(() => {
    return allProducts.filter((p) => {
      const matchCategory =
        filters.category === "All" || p.category === filters.category;

      const matchBrand =
        filters.brands.length === 0 || filters.brands.includes(p.brand);

      const matchPrice = p.price <= filters.maxPrice;

      const matchSearch =
        !searchQuery ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase());

      return matchCategory && matchBrand && matchPrice && matchSearch;
    });
  }, [allProducts, filters, searchQuery]);

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(start, start + itemsPerPage);

  return (
    <section className="lg:col-span-3">
      <h2 className="text-5xl mb-10 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        Market Store
      </h2>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No products found
        </p>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default ProductGrid;
