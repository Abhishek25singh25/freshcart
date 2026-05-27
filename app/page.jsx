"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Sidebar from "@/components/Sidebar";
import ProductCard from "@/components/ProductCard";
import Footer from "@/components/Footer";
import products from "@/data/products";
import { PackageSearch } from "lucide-react";

export default function HomePage() {
  const [category, setCategory] = useState("All");
  const [maxPrice, setMaxPrice] = useState(1000);
  const [search, setSearch] = useState("");

  const filtered = products.filter((product) => {
    const matchCategory = category === "All" || product.category === category;
    const matchPrice = product.price <= maxPrice;
    const matchSearch = product.name.toLowerCase().includes(search.toLowerCase());
    return matchCategory && matchPrice && matchSearch;
  });

  return (
    <div className="min-h-screen flex flex-col">
      <Header onSearch={(text) => setSearch(text)} />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">
        <div className="flex gap-6">

          <Sidebar
            category={category}
            setCategory={setCategory}
            maxPrice={maxPrice}
            setMaxPrice={setMaxPrice}
          />

          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between mb-5">
              <h1 className="text-xl font-bold text-gray-800">
                {category === "All" ? "All Products" : category}
              </h1>
              <span className="text-sm text-gray-400 bg-white px-3 py-1 rounded-full border border-gray-100 shadow-sm">
                {filtered.length} {filtered.length === 1 ? "item" : "items"}
              </span>
            </div>

            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-24 text-gray-400">
                <PackageSearch size={52} className="mb-4 opacity-30" />
                <p className="text-lg font-medium">No products found</p>
                <p className="text-sm mt-1">Try a different search or adjust the filters</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filtered.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            )}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
