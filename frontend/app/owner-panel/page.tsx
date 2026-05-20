"use client";
import { useRouter } from "next/navigation";

export default function OwnerPanel() {
  const router = useRouter();
  return (

    <main className="min-h-screen bg-[#050816] text-white p-10">

      <h1 className="text-6xl font-bold text-cyan-400">
        Owner Panel
      </h1>

      <p className="text-gray-300 mt-4">
        Welcome SC Care Industries Owner Control System.
      </p>

      <div className="grid md:grid-cols-4 gap-8 mt-12">

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Password Control
          </h2>

          <p className="text-gray-300 mt-4">
            Manage all company access passwords.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Staff Management
          </h2>

          <p className="text-gray-300 mt-4">
            Control staff, CEO and managers.
          </p>
        </div>

        <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8">
          <h2 className="text-3xl font-bold text-cyan-300">
            Company Analytics
          </h2>

          <p className="text-gray-300 mt-4">
            Monitor company growth and reports.
          </p>
        </div>

        <div
          onClick={() => router.push("/security-control")}
          className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 cursor-pointer hover:border-cyan-400 transition-all duration-300"
        >
          <h2 className="text-3xl font-bold text-cyan-300">
            Security Center
          </h2>

          <p className="text-gray-300 mt-4">
            Private enterprise security controls.
          </p>
        </div>

      </div>

    </main>
  );
}