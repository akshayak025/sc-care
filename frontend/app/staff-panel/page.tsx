export default function StaffPanel() {

  return (

    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-5xl font-bold text-cyan-400">
        Staff Panel
      </h1>

      <p className="text-gray-300 mt-4">
        Welcome SC Care Industries Staff Member.
      </p>

      <div className="grid md:grid-cols-3 gap-8 mt-12">

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-cyan-300">
            Dealer Requests
          </h2>

          <p className="text-gray-400 mt-3">
            Manage and verify dealer applications.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-cyan-300">
            Retailer Orders
          </h2>

          <p className="text-gray-400 mt-3">
            Track retailer order activities.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">
          <h2 className="text-2xl font-bold text-cyan-300">
            Support Center
          </h2>

          <p className="text-gray-400 mt-3">
            Handle support and service requests.
          </p>
        </div>

      </div>

    </main>

  );

}