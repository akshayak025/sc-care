export default function DistributorLoginPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6 py-24">

      <div className="w-full max-w-2xl bg-white/5 border border-cyan-500/20 rounded-[40px] p-12 backdrop-blur-md">

        <h1 className="text-5xl font-extrabold text-cyan-400 text-center">
          Distributor Login
        </h1>

        <p className="mt-6 text-center text-gray-300">
          Secure distributor portal for orders, stock management and analytics.
        </p>

        <form className="mt-12 space-y-6">

          <input
            type="email"
            placeholder="Email Address"
            className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
          />

          <button
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 rounded-xl transition-all duration-300"
          >
            Login
          </button>

        </form>

        <div className="mt-10 text-center">

          <p className="text-gray-400">
            Need dealership access?
          </p>

          <a
            href="/dealer"
            className="inline-block mt-4 text-cyan-400 hover:text-cyan-300"
          >
            Apply As Dealer
          </a>

        </div>

      </div>

    </main>
  );
}