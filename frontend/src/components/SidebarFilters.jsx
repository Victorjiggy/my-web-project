import React from "react";

const SidebarFilters = ({ filters, setFilters }) => {
  const categories = [
    "All",
    "Air Conditioners",
    "Refrigerators",
    "Gas Cookers",
    "Washing Machines",
    "Others",
    "Water Appliances",
  ];

  const brands = ["Midea", "Bruhm", "Panasonic", "Kenstar", "Royal"];

  // Sub-filters matching your products' variants
  const subFilters = {
    "Air Conditioners": ["1.5 HP", "2 HP", "3 HP", "5 HP"],
    "Washing Machines": ["7 KG", "8 KG", "10 KG", "12 KG"],
    "Refrigerators": ["150 Litres", "190 Litres", "250 Litres", "300 Litres", "470 Litres", "500 Litres", "530 Litres", "600 Litres"],
    "Gas Cookers": ["2 Burners", "3 Burners", "4 Burners", "5 Burners", "Hybrid"],
    "Others": ["20 Litres", "25 Litres", "60 Litres", "1.7 Litres", "1.5 Litres", "4 Litres", "5 Litres", "Normal", "Rechargeable", "Hot & Cold"],
  };

  return (
    <aside className="bg-black shadow p-6 rounded-lg h-190 sm:h-120 md:h-190">
      <h2 className="text-xl font-bold mb-4 text-white">Filters</h2>
      <div className="block sm:flex sm:gap-[10%] md:block">
        {/* Categories */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-blue-200">Categories</h3>
          <div className="space-y-2 text-sm">
            {categories.map((cat) => (
              <label
                key={cat}
                className="block cursor-pointer bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
                bg-clip-text text-transparent"
              >
                <input
                  className="accent-red-400"
                  type="radio"
                  name="category"
                  value={cat}
                  checked={filters.category === cat}
                  onChange={(e) =>
                    setFilters({
                      ...filters,
                      category: e.target.value,
                      subFilter: "", // reset sub-filter when category changes
                    })
                  }
                />{" "}
                {cat}
              </label>
            ))}
          </div>
        </div>

        {/* Dynamic Sub-Filters */}
        {filters.category !== "All" && subFilters[filters.category] && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2 text-blue-200">Options</h3>
            <select
              className="bg-black w-full p-2 border border-white rounded bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
              bg-clip-text text-transparent"
              value={filters.subFilter}
              onChange={(e) =>
                setFilters({ ...filters, subFilter: e.target.value })
              }
            >
              <option className="text-white" value="">
                Select Option
              </option>
              {subFilters[filters.category].map((opt) => (
                <option className="text-white" key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Brands */}
        <div className="mb-6">
          <h3 className="font-semibold mb-2 text-white">Brands</h3>
          <div className="space-y-2 text-sm">
            {brands.map((brand) => (
              <label
                key={brand}
                className="block cursor-pointer bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500
                  bg-clip-text text-transparent"
              >
                <input
                  className="accent-red-400"
                  type="checkbox"
                  checked={filters.brands.includes(brand)}
                  onChange={(e) => {
                    const newBrands = e.target.checked
                      ? [...filters.brands, brand]
                      : filters.brands.filter((b) => b !== brand);
                    setFilters({ ...filters, brands: newBrands });
                  }}
                />{" "}
                {brand}
              </label>
            ))}
          </div>
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold mb-2 text-white">Price Range</h3>
        <input
          type="range"
          min="38000"
          max="1500000"
          value={filters.maxPrice}
          onChange={(e) =>
            setFilters({ ...filters, maxPrice: parseInt(e.target.value) })
          }
          className="w-full"
        />
        <p className="text-sm mt-2 text-white">
          Max Price: ₦{filters.maxPrice.toLocaleString()}
        </p>
      </div>
    </aside>
  );
};

export default SidebarFilters;
