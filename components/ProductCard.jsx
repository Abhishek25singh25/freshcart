"use client";

import Image from "next/image";
import Link from "next/link";
import { ShoppingCart } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useState } from "react";

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  function handleAdd(e) {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <Link href={`/product/${product.id}`}>
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-200 overflow-hidden group cursor-pointer h-full flex flex-col">

        <div className="relative w-full h-48 bg-gray-50 overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="300px"
          />
          <span className="absolute top-2 left-2 bg-white text-blue-600 text-xs font-semibold px-2 py-0.5 rounded-full shadow-sm">
            {product.category}
          </span>
        </div>

        <div className="p-4 flex flex-col flex-1">
          <p className="text-sm font-semibold text-gray-800 mb-1 line-clamp-1">{product.name}</p>

          <div className="flex mb-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <span key={star} className={`text-sm ${star <= product.rating ? "text-yellow-400" : "text-gray-200"}`}>
                ★
              </span>
            ))}
          </div>

          <p className="text-lg font-bold text-gray-900 mb-3">${product.price}</p>

          <button
            onClick={handleAdd}
            className={`mt-auto w-full flex items-center justify-center gap-2 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 ${
              added ? "bg-green-500" : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            <ShoppingCart size={14} />
            {added ? "Added to Cart!" : "Add to Cart"}
          </button>
        </div>

      </div>
    </Link>
  );
}
