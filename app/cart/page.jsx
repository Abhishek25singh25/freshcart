"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus, ShoppingBag } from "lucide-react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { cartItems, removeFromCart, changeQty, clearCart, totalPrice } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <div className="flex-1 flex flex-col items-center justify-center gap-4 text-gray-400">
          <div className="bg-gray-100 p-6 rounded-full">
            <ShoppingBag size={40} className="opacity-40" />
          </div>
          <p className="text-xl font-semibold text-gray-600">Your cart is empty</p>
          <p className="text-sm">Looks like you haven't added anything yet.</p>
          <Link href="/" className="mt-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-xl text-sm font-semibold transition-colors">
            Start Shopping
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const shipping = totalPrice >= 100 ? 0 : 9.99;
  const total = totalPrice + shipping;

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8">

        <div className="flex items-center justify-between mb-6">
          <h1 className="text-xl font-bold text-gray-800">Shopping Cart</h1>
          <button
            onClick={clearCart}
            className="text-sm text-red-400 hover:text-red-600 transition-colors"
          >
            Clear all
          </button>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">

          <div className="flex-1 flex flex-col gap-3">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex gap-4">

                <Link href={`/product/${item.id}`} className="relative w-20 h-20 rounded-lg overflow-hidden bg-gray-50 shrink-0">
                  <Image src={item.image} alt={item.name} fill className="object-cover" sizes="80px" />
                </Link>

                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start gap-2">
                    <div>
                      <p className="font-semibold text-gray-800 text-sm">{item.name}</p>
                      <p className="text-xs text-gray-400 mt-0.5">{item.category}</p>
                      <p className="text-sm font-bold text-gray-900 mt-1">${item.price}</p>
                    </div>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors p-1"
                    >
                      <Trash2 size={15} />
                    </button>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                      <button
                        onClick={() => changeQty(item.id, item.qty - 1)}
                        className="px-2.5 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 py-1.5 text-sm font-semibold border-x border-gray-200 bg-gray-50">
                        {item.qty}
                      </span>
                      <button
                        onClick={() => changeQty(item.id, item.qty + 1)}
                        className="px-2.5 py-1.5 text-gray-500 hover:bg-gray-50 transition-colors"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="font-bold text-gray-900 text-sm">${(item.price * item.qty).toFixed(2)}</p>
                  </div>
                </div>

              </div>
            ))}
          </div>

          <div className="w-full lg:w-72 shrink-0">
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5 sticky top-20">
              <h2 className="font-bold text-gray-800 mb-4">Order Summary</h2>

              <div className="space-y-2 text-sm">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-green-600 font-medium" : ""}>
                    {shipping === 0 ? "Free" : `$${shipping}`}
                  </span>
                </div>
              </div>

              {totalPrice < 100 && (
                <p className="text-xs text-blue-500 bg-blue-50 rounded-lg px-3 py-2 mt-3">
                  Add ${(100 - totalPrice).toFixed(2)} more for free shipping!
                </p>
              )}

              <div className="border-t border-gray-100 mt-4 pt-4 flex justify-between font-bold text-gray-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>

              <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold text-sm transition-colors">
                Proceed to Checkout
              </button>

              <Link href="/" className="block text-center mt-3 text-sm text-blue-600 hover:underline">
                Continue Shopping
              </Link>
            </div>
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}
