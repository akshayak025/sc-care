export default function ProductsPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-8 py-24">

      <h1 className="text-6xl font-extrabold text-center text-cyan-400">
        Our Products
      </h1>

      <p className="text-center text-gray-300 mt-6 max-w-3xl mx-auto">
        Premium cleaning solutions designed for homes, offices and businesses.
      </p>

      <div className="grid md:grid-cols-3 gap-10 mt-20">

        {/* Product 1 */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">

          <img
            src="/products/floormax.png"
            alt="FLOORMAX"
            className="w-32 h-40 object-contain mx-auto"
          />

          <h2 className="text-3xl font-bold text-cyan-300 mt-6">
            FLOORMAX
          </h2>

          <p className="mt-4 text-gray-300">
            Premium floor cleaner with long lasting fragrance.
          </p>

        </div>

        {/* Product 2 */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">

          <img
            src="/products/glasscleaner.png"
            alt="Glass Cleaner"
            className="w-32 h-40 object-contain mx-auto"
          />

          <h2 className="text-3xl font-bold text-cyan-300 mt-6">
            Glass Cleaner
          </h2>

          <p className="mt-4 text-gray-300">
            Crystal clear cleaning for mirrors and glass.
          </p>

        </div>

        {/* Product 3 */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">

          <img
            src="/products/toiletcleaner.png"
            alt="Toilet Cleaner"
            className="w-32 h-40 object-contain mx-auto"
          />

          <h2 className="text-3xl font-bold text-cyan-300 mt-6">
            Toilet Cleaner
          </h2>

          <p className="mt-4 text-gray-300">
            Strong stain removal with hygienic protection.
          </p>

        </div>

      </div>

    </main>
  );
}