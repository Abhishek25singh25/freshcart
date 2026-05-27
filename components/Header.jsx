"use client";

import Link from "next/link";
import { ShoppingCart, Search, User, Zap } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function Header({ onSearch }) {
  const { totalItems } = useCart();

  return (
    <header className="bg-blue-600 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center gap-4">

        <Link href="/" className="flex items-center gap-2 shrink-0">
          <div className="bg-white text-blue-600 p-1 rounded-md">
            <Zap size={18} fill="currentColor" />
          </div>
          <span className="text-xl font-bold tracking-tight">FreshCart</span>
        </Link>

        <div className="flex-1 flex items-center bg-white rounded-lg shadow-sm overflow-hidden">
          <Search size={15} className="ml-3 text-gray-400 shrink-0" />
          <input
            type="text"
            placeholder="Search products..."
            onChange={(e) => onSearch && onSearch(e.target.value)}
            className="w-full px-3 py-2.5 text-gray-800 text-sm outline-none"
          />
        </div>

        <Link href="/cart" className="relative shrink-0">
          <div className="flex items-center gap-2 bg-white text-blue-600 font-semibold px-4 py-2 rounded-lg hover:bg-blue-50 transition-colors">
            <ShoppingCart size={17} />
            <span className="text-sm">Cart</span>
          </div>
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center font-bold shadow">
              {totalItems}
            </span>
          )}
        </Link>

        <button className="bg-blue-500 hover:bg-blue-700 p-2.5 rounded-full transition-colors shrink-0">
          <User size={17} />
        </button>

      </div>
    </header>
  );
}
