export default function ContactPage() {
  return (
    <main className="min-h-screen bg-[#050816] text-white px-8 py-24">

      {/* Heading */}

      <section className="text-center">

        <h1 className="text-6xl font-extrabold text-cyan-400">
          Contact SC Care
        </h1>

        <p className="mt-8 text-xl text-gray-300 max-w-3xl mx-auto">
          Contact our team for dealership, distribution, support or business inquiries.
        </p>

      </section>

      {/* Contact Grid */}

      <section className="grid md:grid-cols-2 gap-12 mt-24">

        {/* Left Side */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-[40px] p-10 backdrop-blur-md">

          <h2 className="text-4xl font-bold text-cyan-300">
            Get In Touch
          </h2>

          <div className="mt-10 space-y-8">

            <div>
              <h3 className="text-2xl font-semibold text-cyan-400">
                Address
              </h3>

              <p className="mt-2 text-gray-300">
                Sadar Bazar, Kelwa Rajsamand,
                Rajasthan - 313334
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-cyan-400">
                Mobile
              </h3>

              <p className="mt-2 text-gray-300">
                +91 7219975025
              </p>
            </div>

            <div>
              <h3 className="text-2xl font-semibold text-cyan-400">
                Email
              </h3>

              <p className="mt-2 text-gray-300">
                sccareindustries@gmail.com
              </p>
            </div>

          </div>

        </div>

        {/* Right Side */}

        <div className="bg-white/5 border border-cyan-500/20 rounded-[40px] p-10 backdrop-blur-md">

          <h2 className="text-4xl font-bold text-cyan-300">
            Send Message
          </h2>

          <form className="mt-10 space-y-6">

            <input
              type="text"
              placeholder="Full Name"
              className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
            />

            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
            />

            <input
              type="text"
              placeholder="Mobile Number"
              className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
            />

            <textarea
              placeholder="Your Message"
              rows={5}
              className="w-full bg-black/30 border border-cyan-500/20 rounded-xl px-5 py-4 outline-none"
            ></textarea>

            <button
              className="w-full bg-cyan-400 hover:bg-cyan-300 text-black font-bold py-4 rounded-xl transition-all duration-300"
            >
              Send Message
            </button>

          </form>

        </div>

      </section>

    </main>
  );
}