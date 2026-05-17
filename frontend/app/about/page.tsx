export default function AboutPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-8 py-24">

      {/* Heading */}

      <section className="text-center">

        <h1 className="text-6xl font-extrabold text-cyan-400">
          About SC Care Industries
        </h1>

        <p className="mt-8 text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed">
          SC Care Industries is a fast growing Indian cleaning products company
          focused on premium quality, strong distribution network and smart business solutions.
        </p>

      </section>

      {/* Mission & Vision */}

      <section className="grid md:grid-cols-2 gap-10 mt-24">

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-md hover:scale-105 transition-all duration-500">

          <h2 className="text-4xl font-bold text-cyan-300">
            Our Mission
          </h2>

          <p className="mt-6 text-gray-300 leading-relaxed">
            To provide high quality cleaning solutions across India with strong dealer support,
            affordable pricing and trusted customer service.
          </p>

        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-md hover:scale-105 transition-all duration-500">

          <h2 className="text-4xl font-bold text-cyan-300">
            Our Vision
          </h2>

          <p className="mt-6 text-gray-300 leading-relaxed">
            To become India's leading FMCG cleaning brand with advanced distribution,
            smart automation and nationwide dealer network.
          </p>

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="mt-28">

        <h2 className="text-5xl font-bold text-center text-cyan-400">
          Why Choose Us
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">

            <h3 className="text-3xl font-bold text-cyan-300">
              Premium Quality
            </h3>

            <p className="mt-4 text-gray-300">
              Advanced cleaning formulas with long lasting fragrance and strong performance.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">

            <h3 className="text-3xl font-bold text-cyan-300">
              Dealer Network
            </h3>

            <p className="mt-4 text-gray-300">
              Fast growing distributor and retailer network across multiple cities.
            </p>

          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">

            <h3 className="text-3xl font-bold text-cyan-300">
              Smart Business
            </h3>

            <p className="mt-4 text-gray-300">
              Enterprise automation, analytics and modern supply chain system.
            </p>

          </div>

        </div>

      </section>

      {/* Stats */}

      <section className="grid md:grid-cols-4 gap-8 mt-28">

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-bold text-cyan-400">500+</h3>
          <p className="mt-4 text-gray-300">Dealers</p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-bold text-cyan-400">50K+</h3>
          <p className="mt-4 text-gray-300">Customers</p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-bold text-cyan-400">25+</h3>
          <p className="mt-4 text-gray-300">Cities</p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 text-center">
          <h3 className="text-5xl font-bold text-cyan-400">100%</h3>
          <p className="mt-4 text-gray-300">Quality Focus</p>
        </div>

      </section>

    </main>
  );
}