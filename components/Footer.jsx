import Link from "next/link";
import { Zap } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-6xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-8">

          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="bg-blue-600 text-white p-1 rounded-md">
                <Zap size={16} fill="currentColor" />
              </div>
              <span className="text-lg font-bold">FreshCart</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">
              Shop smart. Shop fresh. Great products at great prices.
            </p>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Shop</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <Link href="/" className="hover:text-white transition-colors">All Products</Link>
              <Link href="/?category=Electronics" className="hover:text-white transition-colors">Electronics</Link>
              <Link href="/?category=Clothing" className="hover:text-white transition-colors">Clothing</Link>
              <Link href="/?category=Home" className="hover:text-white transition-colors">Home</Link>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-3 text-gray-200">Company</h4>
            <div className="flex flex-col gap-2 text-sm text-gray-400">
              <a href="#" className="hover:text-white transition-colors">About Us</a>
              <a href="#" className="hover:text-white transition-colors">Contact</a>
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            </div>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-6 text-center text-sm text-gray-500">
          © {new Date().getFullYear()} FreshCart. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
