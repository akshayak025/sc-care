export default function CeoPanel() {
  return (
    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-6xl font-bold text-cyan-400">
        CEO Panel
      </h1>

      <p className="text-gray-300 mt-4">
        Welcome SC Care Industries CEO.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Company Analytics
          </h2>

          <p className="text-gray-300 mt-4">
            View company performance and reports.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Order Monitoring
          </h2>

          <p className="text-gray-300 mt-4">
            Track delayed and active orders.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Staff Control
          </h2>

          <p className="text-gray-300 mt-4">
            Manage managers and staff activities.
          </p>
        </div>

      </div>

    </main>
  );
}