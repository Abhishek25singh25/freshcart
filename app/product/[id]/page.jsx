"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ShoppingCart, Minus, Plus } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";
import products from "@/data/products";

export default function ProductPage({ params }) {
  const product = products.find((p) => p.id === Number(params.id));
  const { addToCart } = useCart();
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center gap-3 text-gray-400">
          <p className="text-xl font-medium">Product not found</p>
          <Link href="/" className="text-blue-600 hover:underline text-sm">← Back to shop</Link>
        </div>
        <Footer />
      </div>
    );
  }

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) {
      addToCart(product);
    }
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">

        <Link href="/" className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-blue-600 mb-6 transition-colors">
          <ArrowLeft size={15} />
          Back to products
        </Link>

        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 md:p-8">
          <div className="flex flex-col md:flex-row gap-8">

            <div className="relative w-full md:w-96 h-80 md:h-96 bg-gray-50 rounded-xl overflow-hidden shrink-0">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="400px"
                priority
              />
            </div>

            <div className="flex-1">
              <span className="inline-block bg-blue-50 text-blue-600 text-xs font-semibold px-3 py-1 rounded-full mb-3">
                {product.category}
              </span>

              <h1 className="text-2xl font-bold text-gray-900 mb-2">{product.name}</h1>

              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <span key={star} className={`text-lg ${star <= product.rating ? "text-yellow-400" : "text-gray-200"}`}>
                      ★
                    </span>
                  ))}
                </div>
                <span className="text-sm text-gray-400">{product.rating} out of 5</span>
              </div>

              <p className="text-3xl font-bold text-gray-900 mb-4">${product.price}</p>

              <p className="text-gray-500 text-sm leading-relaxed mb-6">{product.description}</p>

              <div className="flex items-center gap-4 mb-6">
                <span className="text-sm font-medium text-gray-700">Quantity</span>
                <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setQty(qty > 1 ? qty - 1 : 1)}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Minus size={14} />
                  </button>
                  <span className="px-5 py-2 text-sm font-semibold border-x border-gray-200 bg-gray-50">
                    {qty}
                  </span>
                  <button
                    onClick={() => setQty(qty + 1)}
                    className="px-3 py-2 text-gray-600 hover:bg-gray-50 transition-colors"
                  >
                    <Plus size={14} />
                  </button>
                </div>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-xl font-semibold text-white text-sm transition-all duration-200 ${
                  added ? "bg-green-500" : "bg-blue-600 hover:bg-blue-700"
                }`}
              >
                <ShoppingCart size={16} />
                {added ? "Added to Cart!" : `Add ${qty > 1 ? `${qty} items` : "to Cart"}`}
              </button>
            </div>

          </div>
        </div>

      </main>

      <Footer />
    </div>
  );
}
