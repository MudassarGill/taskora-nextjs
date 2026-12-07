"use client";

import { useEffect, useState } from "react";
import ProductBox from "@/components/ProductBox";
import { tableProducts } from "@/data/products";
import { fetchProducts } from "@/lib/api";

export default function FeaturedTables() {
  const [items, setItems] = useState(tableProducts);

  useEffect(() => {
    let active = true;
    fetchProducts()
      .then((data) => {
        if (active && Array.isArray(data) && data.length > 0) {
          setItems(data);
        }
      })
      .catch(() => {
        // Keep local fallback when backend is not running
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
      {items.map((item) => (
        <ProductBox key={item.slug} item={item} />
      ))}
    </div>
  );
}

