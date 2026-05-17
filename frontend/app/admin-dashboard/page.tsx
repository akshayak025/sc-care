export default function AdminDashboard() {
  return (
    <main className="min-h-screen bg-[#050816] text-white flex">

      {/* Sidebar */}
      <aside className="w-72 bg-black/30 border-r border-cyan-500/20 p-8">

        <h1 className="text-3xl font-bold text-cyan-400">
          SC CARE
        </h1>

        <div className="mt-12 space-y-6 text-lg">

          <a href="#" className="block hover:text-cyan-400">
            Dashboard
          </a>

          <a href="#" className="block hover:text-cyan-400">
            Dealers
          </a>

          <a href="#" className="block hover:text-cyan-400">
            Retailers
          </a>

          <a href="#" className="block hover:text-cyan-400">
            Orders
          </a>

          <a href="#" className="block hover:text-cyan-400">
            Analytics
          </a>

          <a href="#" className="block hover:text-cyan-400">
            Settings
          </a>

        </div>

      </aside>

      {/* Main Content */}
      <section className="flex-1 p-10">

        <h2 className="text-5xl font-bold text-cyan-400">
          Admin Dashboard
        </h2>

        <p className="text-gray-400 mt-4">
          Welcome to SC Care Industries management panel.
        </p>

        {/* Cards */}
        <div className="grid md:grid-cols-4 gap-6 mt-12">

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">
            <h3 className="text-gray-400">
              Total Dealers
            </h3>

            <p className="text-4xl font-bold mt-4 text-cyan-400">
              520
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">
            <h3 className="text-gray-400">
              Retailers
            </h3>

            <p className="text-4xl font-bold mt-4 text-cyan-400">
              12K
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">
            <h3 className="text-gray-400">
              Orders
            </h3>

            <p className="text-4xl font-bold mt-4 text-cyan-400">
              8,420
            </p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-6">
            <h3 className="text-gray-400">
              Revenue
            </h3>

            <p className="text-4xl font-bold mt-4 text-cyan-400">
              ₹24L
            </p>
          </div>

        </div>
        {/* Dealer Requests */}

        <div className="mt-16">

          <h3 className="text-3xl font-bold text-cyan-400">
            Dealer Requests
          </h3>

          <div className="mt-8 bg-white/5 border border-cyan-500/20 rounded-3xl overflow-hidden">

            <table className="w-full">

              <thead className="bg-cyan-500/10 text-cyan-300">

                <tr>

                  <th className="text-left px-6 py-4">
                    Name
                  </th>

                  <th className="text-left px-6 py-4">
                    City
                  </th>

                  <th className="text-left px-6 py-4">
                    Status
                  </th>

                  <th className="text-left px-6 py-4">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-t border-cyan-500/10">

                  <td className="px-6 py-5">
                    Sharma Traders
                  </td>

                  <td className="px-6 py-5">
                    Rajsamand
                  </td>

                  <td className="px-6 py-5 text-yellow-400">
                    Pending
                  </td>

                  <td className="px-6 py-5 flex gap-3">

                    <button className="bg-green-500 hover:bg-green-400 text-black px-5 py-2 rounded-xl font-semibold">
                      Approve
                    </button>

                    <button className="bg-red-500 hover:bg-red-400 text-white px-5 py-2 rounded-xl font-semibold">
                      Reject
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

        {/* Dealer Requests */}

        <div className="mt-16">

          <h3 className="text-3xl font-bold text-cyan-400">
            Retailer Requests
          </h3>

          <div className="mt-8 bg-white/5 border border-cyan-500/20 rounded-3xl overflow-hidden">

            <table className="w-full">

              <thead className="bg-cyan-500/10 text-cyan-300">

                <tr>

                  <th className="text-left px-6 py-4">
                    Name
                  </th>

                  <th className="text-left px-6 py-4">
                    City
                  </th>

                  <th className="text-left px-6 py-4">
                    Status
                  </th>

                  <th className="text-left px-6 py-4">
                    Action
                  </th>

                </tr>

              </thead>

              <tbody>

                <tr className="border-t border-cyan-500/10">

                  <td className="px-6 py-5">
                    Mahaveer Store
                  </td>

                  <td className="px-6 py-5">
                    Udaipur
                  </td>

                  <td className="px-6 py-5 text-yellow-400">
                    Pending
                  </td>

                  <td className="px-6 py-5 flex gap-3">

                    <button className="bg-green-500 hover:bg-green-400 text-black px-5 py-2 rounded-xl font-semibold">
                      Approve
                    </button>

                    <button className="bg-red-500 hover:bg-red-400 text-white px-5 py-2 rounded-xl font-semibold">
                      Reject
                    </button>

                  </td>

                </tr>

              </tbody>

            </table>

          </div>

        </div>

      </section>

    </main>
  );
}