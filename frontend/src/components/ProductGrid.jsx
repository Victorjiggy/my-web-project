import React, { useState, useMemo, useEffect } from "react";
import ProductCard from "./ProductCard";
import productsData from "../data/products";

const ProductGrid = ({ filters, searchQuery }) => {
  const [allProducts, setAllProducts] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  useEffect(() => {
    setAllProducts(productsData);
  }, []);

  useEffect(() => {
    setCurrentPage(1);
  }, [filters, searchQuery]);

  /* ================= FILTERING ================= */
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

      const matchSubFilter =
        !filters.subFilter ||
        p.variants.some((v) => v.label === filters.subFilter);

      return (
        matchCategory &&
        matchBrand &&
        matchPrice &&
        matchSearch &&
        matchSubFilter
      );
    });
  }, [allProducts, filters, searchQuery]);

  /* ================= PAGINATION ================= */
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const start = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(
    start,
    start + itemsPerPage
  );

  const getPageNumbers = () => {
    const pages = [];
    const visibleMiddle = 4;

    if (totalPages <= 10) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
      return pages;
    }

    // First pages
    pages.push(1, 2, 3);

    // Left dots
    if (currentPage > 5) {
      pages.push("...");
    }

    // Middle pages
    const middleStart = Math.max(4, currentPage - 1);
    const middleEnd = Math.min(totalPages - 3, currentPage + 2);

    for (let i = middleStart; i <= middleEnd; i++) {
      pages.push(i);
    }

    // Right dots
    if (currentPage < totalPages - 4) {
      pages.push("...");
    }

    // Last pages
    pages.push(totalPages - 2, totalPages - 1, totalPages);

    return [...new Set(pages)];
  };

  return (
    <section className="lg:col-span-3" id="products">
      <h2 className="text-5xl mb-10 text-center bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
        Market Store
      </h2>

      {filteredProducts.length === 0 && (
        <p className="text-center text-gray-500 py-10">
          No products found
        </p>
      )}

      {/* PRODUCT GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-6">
        {paginatedProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* PAGINATION */}
      {totalPages > 1 && (
        <div className="flex justify-center items-center gap-2 mt-10 flex-wrap">
          {/* Prev */}
          <button
            onClick={() =>
              setCurrentPage((p) => Math.max(p - 1, 1))
            }
            disabled={currentPage === 1}
            className="px-4 py-2 rounded bg-blue-300 text-white disabled:opacity-40"
          >
            Prev
          </button>

          {/* Page Numbers */}
          {getPageNumbers().map((page, index) =>
            page === "..." ? (
              <span key={index} className="px-3 text-gray-400">
                …
              </span>
            ) : (
              <button
                key={page}
                onClick={() => setCurrentPage(page)}
                className={`px-4 py-2 rounded ${
                  currentPage === page
                    ? "bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 text-white"
                    : "bg-gray-700 text-white hover:bg-blue-600"
                }`}
              >
                {page}
              </button>
            )
          )}

          {/* Next */}
          <button
            onClick={() =>
              setCurrentPage((p) =>
                Math.min(p + 1, totalPages)
              )
            }
            disabled={currentPage === totalPages}
            className="px-4 py-2 rounded bg-blue-300 text-white disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default ProductGrid;
