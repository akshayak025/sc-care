export default function AdminLoginPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white flex items-center justify-center px-6">

      <div className="w-full max-w-md bg-white/5 border border-cyan-500/20 rounded-[32px] p-10 backdrop-blur-xl">

        <h1 className="text-5xl font-bold text-center text-cyan-400 drop-shadow-[0_0_25px_rgba(0,255,255,0.7)]">
          Admin Login
        </h1>

        <p className="text-center text-gray-400 mt-4">
          Secure SC Care Industries admin access.
        </p>

        <form className="mt-10 space-y-6">

          <input
            type="email"
            placeholder="Admin Email"
            className="w-full px-5 py-4 rounded-xl bg-black/30 border border-cyan-500/20 outline-none focus:border-cyan-400"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full px-5 py-4 rounded-xl bg-black/30 border border-cyan-500/20 outline-none focus:border-cyan-400"
          />

          <button
            type="submit"
            className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 rounded-xl transition shadow-[0_0_25px_rgba(0,255,255,0.6)]"
          >
            Login
          </button>

        </form>

      </div>

    </main>
  );
}