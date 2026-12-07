"use client";

import { useEffect, useState } from "react";
import ProductBox from "@/components/ProductBox";
import { tableProducts } from "@/data/products";
import { fetchProducts } from "@/lib/api";

const categories = ["All", "Coffee Tables", "Side Tables", "Console Tables"];

export default function CollectionPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [items, setItems] = useState(tableProducts);
  const [sourceLabel, setSourceLabel] = useState("Local Preview");

  useEffect(() => {
    let active = true;
    fetchProducts(selectedCategory)
      .then((data) => {
        if (!active) return;
        setItems(data);
        setSourceLabel("FastAPI Backend");
      })
      .catch(() => {
        if (!active) return;
        const fallback =
          selectedCategory === "All"
            ? tableProducts
            : tableProducts.filter((p) => p.category === selectedCategory);
        setItems(fallback);
        setSourceLabel("Local Preview");
      });

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  return (
    <main className="min-h-screen bg-stone-50 px-6 py-20">
      <div className="max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto">
          <span className="text-sm font-semibold uppercase tracking-widest text-amber-700">
            Sofa Store Gallery &bull; {sourceLabel}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-stone-900 mt-2">
            Table &amp; Living Room Boxes
          </h1>
          <p className="text-stone-600 mt-4 leading-7">
            Browse every table piece crafted to pair with Sofa Store seating.
            Click any box to open its dedicated detail route.
          </p>
        </div>

        {/* Category Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-10">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                selectedCategory === category
                  ? "bg-amber-700 text-white"
                  : "bg-white text-stone-700 border border-stone-300 hover:bg-stone-100"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Product Boxes Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12">
          {items.map((item) => (
            <ProductBox key={item.slug} item={item} />
          ))}
        </div>
      </div>
    </main>
  );
}
