"use client";

export default function Sidebar({ category, setCategory, maxPrice, setMaxPrice }) {
  const categories = ["All", "Electronics", "Clothing", "Home"];

  return (
    <div className="w-48 shrink-0">

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 mb-4">
        <h3 className="font-semibold text-gray-800 mb-3 text-sm uppercase tracking-wide">Category</h3>
        <div className="flex flex-col gap-1">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-left text-sm px-3 py-2 rounded-lg transition-colors ${
                category === cat
                  ? "bg-blue-600 text-white font-medium"
                  : "text-gray-600 hover:bg-gray-50"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
        <h3 className="font-semibold text-gray-800 mb-1 text-sm uppercase tracking-wide">Max Price</h3>
        <p className="text-2xl font-bold text-blue-600 mb-3">${maxPrice}</p>
        <input
          type="range"
          min={0}
          max={1000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full"
        />
        <div className="flex justify-between text-xs text-gray-400 mt-1">
          <span>$0</span>
          <span>$1000</span>
        </div>
      </div>

    </div>
  );
}
