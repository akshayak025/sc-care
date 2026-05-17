export default function ApplyJobPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-8 py-24">

      {/* Careers Section */}

      <section id="careers" className="max-w-7xl mx-auto">

        <h2 className="text-5xl font-bold text-center text-cyan-400">
          Careers At SC Care
        </h2>

        <p className="text-center text-gray-300 mt-4 max-w-3xl mx-auto">
          Join our growing team and build your career with SC Care Industries.
        </p>

        <div className="grid md:grid-cols-2 gap-10 mt-16">

          {/* Vacancy Card */}

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">

            <h3 className="text-3xl font-bold text-cyan-300">
              Sales Executive
            </h3>

            <p className="mt-4 text-gray-300">
              Location: Rajasthan
            </p>

            <p className="mt-2 text-gray-400">
              Experience: 1+ Years
            </p>

            <p className="mt-6 text-gray-300">
              Handle dealer network and product sales across assigned areas.
            </p>

            <button className="mt-8 bg-cyan-500 hover:bg-cyan-400 text-black font-bold px-8 py-3 rounded-full transition-all duration-300">
              Apply Now
            </button>

          </div>

          {/* Application Form */}

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md">

            <h3 className="text-3xl font-bold text-cyan-300">
              Apply For Job
            </h3>

            <div className="mt-8 flex flex-col gap-5">

              <input required
                type="text"
                placeholder="Full Name"
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />

              <input required
                type="email"
                placeholder="Email Address"
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />

              <input required
                type="text"
                placeholder="Mobile Number"
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
              />

              <select required
                className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-3 outline-none focus:border-cyan-400 text-gray-300"
              >

                <option>
                   Select Position
                </option>

                <option>
                  Sales Executive
                </option>

                <option>
                  Marketing Manager
                </option>

                <option>
                  Area Sales Manager
                </option>

                <option>
                  Distributor Support Staff
                </option>

              </select>

              <label className="bg-black/30 border border-cyan-500/20 rounded-xl px-4 py-4 cursor-pointer text-gray-300 hover:border-cyan-400 transition text-center">

                Choose Your Resume

               <input
  type="file"
  required
  className="hidden"
/>

              </label>

              <button className="bg-cyan-500 hover:bg-cyan-400 text-black font-bold py-4 rounded-2xl transition-all duration-300">
                Submit Application
              </button>

            </div>

          </div>

        </div>

      </section>

    </main>
  );
}