"use client";
import { useState, useEffect } from "react"

import { motion } from "framer-motion";
export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false)
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";
    }
  }, [menuOpen]);
  return (

    <main className="min-h-screen bg-[#050816] text-white relative overflow-hidden">

      <div className="absolute top-40 left-20 w-72 h-72 bg-cyan-500/20 blur-[120px] rounded-full"></div>

      <div className="absolute bottom-40 right-20 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

      {/* Navbar */}

      <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-5 backdrop-blur-xl bg-black/20 border-b border-cyan-500/10">

        {/* Logo */}
        <h1 className="text-3xl font-bold tracking-wide text-cyan-400">
          SC CARE INDUSTRIES
        </h1>

        {/* Menu */}
        <button
          className="md:hidden text-cyan-400 text-3xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>
        <div className="hidden md:flex items-center gap-6 text-gray-300 font-medium">

          <a href="#home" className="hover:text-cyan-400 transition">
            Home
          </a>

          <a href="/products" className="hover:text-cyan-400 transition">
            Products
          </a>

          <a href="/about" className="hover:text-cyan-400 transition">
            About
          </a>

          <a href="#dealer" className="hover:text-cyan-400 transition">
            Dealer Apply
          </a>

          <a href="/distributor-login" className="hover:text-cyan-400 transition">
            Distributor Login
          </a>

          <a href="/retailer-login" className="hover:text-cyan-400 transition">
            Retailer Login
          </a>

          <a href="/apply-job" className="hover:text-cyan-400 transition">
            Apply Job
          </a>

        </div>

        {menuOpen && (
          <div className="md:hidden absolute top-20 left-0 w-full bg-[#050816]/95 backdrop-blur-lg border-t border-cyan-500/20 flex flex-col items-center gap-6 py-8 text-lg z-50">

            <a href="#home" onClick={() => setMenuOpen(false)}>
              Home
            </a>

            <a href="/products" onClick={() => setMenuOpen(false)}>
              Products
            </a>

            <a href="/about" onClick={() => setMenuOpen(false)}>
              About
            </a>

            <a href="#dealer" onClick={() => setMenuOpen(false)}>
              Dealer Apply
            </a>

            <a href="/distributor-login" onClick={() => setMenuOpen(false)}>
              Distributor Login
            </a>

            <a href="/retailer-login" onClick={() => setMenuOpen(false)}>
              Retailer Login
            </a>

          </div>
        )}

        {/* Contact Button */}
        <a href="/contact" className="bg-cyan-500 hover:bg-cyan-400 transition px-6 py-3 rounded-full text-black font-semibold">
          Contact
        </a>

      </nav>

      {/* Hero Section */}
      <motion.section id="Home"
        initial={{ opacity: 0, y: 80 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="flex flex-col items-center justify-center text-center px-6 py-28"
      >

        <h2 className="text-5xl md:text-7xl font-extrabold drop-shadow-[0_0_25px_rgba(0,255,255,0.7)] leading-tight max-w-5xl">
          India's <span className="text-cyan-400 drop-shadow-[0_0_20px_rgba(0,255,255,0.9)]">Growing Cleaning Brand</span>
        </h2>

        <p className="mt-8 text-lg text-gray-300 max-w-2xl">
          SC Care Industries delivers premium quality cleaning.
          solutions for homes, shops, offices and businesses across India.
        </p>

        <div className="flex gap-4 mt-10 flex-wrap justify-center">
          <button className="bg-cyan-500 hover:bg-cyan-400 text-black px-7 py-3 rounded-2xl font-bold transition">
            Explore Products
          </button>

          <button className="border border-cyan-400 hover:bg-cyan-400 hover:text-black px-7 py-3 rounded-2xl font-bold transition">
            Become Dealer
          </button>
        </div>
      </motion.section>


      {/* Why Choose SC Care */}

      <section id="about" className="px-8 py-24">

        <h2 className="text-5xl font-bold text-center text-cyan-400">
          Why Choose SC Care
        </h2>

        <p className="text-center text-gray-300 mt-4">
          Trusted cleaning solutions built for modern India.
        </p>

        <div className="grid md:grid-cols-3 gap-10 mt-16">

          {/* Box 1 */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-md hover:scale-105 transition">

            <h3 className="text-3xl font-bold text-cyan-300">
              Premium Quality
            </h3>

            <p className="mt-5 text-gray-300">
              High-performance cleaning formulas with premium fragrances and powerful results.
            </p>

          </div>

          {/* Box 2 */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-md hover:scale-105 transition">

            <h3 className="text-3xl font-bold text-cyan-300">
              Dealer Network
            </h3>

            <p className="mt-5 text-gray-300">
              Strong distributor and retailer network designed for fast business growth.
            </p>

          </div>

          {/* Box 3 */}
          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-10 backdrop-blur-md hover:scale-105 transition">

            <h3 className="text-3xl font-bold text-cyan-300">
              Trusted Brand
            </h3>

            <p className="mt-5 text-gray-300">
              SC Care Industries focuses on quality, trust and long-term business relationships.
            </p>

          </div>

        </div>

      </section>


      {/* Stats Section */}
      <section className="py-24 px-8">
        <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-8 text-center">

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">
            <h2 className="text-5xl font-extrabold text-cyan-400">500+</h2>
            <p className="mt-4 text-gray-300">Dealers Network</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">
            <h2 className="text-5xl font-extrabold text-cyan-400">50K+</h2>
            <p className="mt-4 text-gray-300">Happy Customers</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">
            <h2 className="text-5xl font-extrabold text-cyan-400">25+</h2>
            <p className="mt-4 text-gray-300">Cities Covered</p>
          </div>

          <div className="bg-white/5 border border-cyan-500/20 rounded-3xl p-8 backdrop-blur-md hover:scale-105 transition-all duration-500">
            <h2 className="text-5xl font-extrabold text-cyan-400">100%</h2>
            <p className="mt-4 text-gray-300">Premium Quality</p>
          </div>

        </div>
      </section>

      {/* Dealer Section */}

      <section id="dealer" className="px-8 py-24">

        <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-400/20 rounded-[40px] p-16 text-center backdrop-blur-md">

          <h2 className="text-5xl font-bold text-cyan-300">
            Become Our Dealer
          </h2>

          <p className="mt-6 text-xl text-gray-300 max-w-3xl mx-auto">
            Join SC Care Industries and grow your business with premium cleaning products,
            strong support and wholesale pricing.
          </p>

          <div className="flex flex-wrap justify-center gap-6 mt-12">

            <button className="bg-cyan-400 hover:bg-cyan-300 text-black font-bold px-10 py-4 rounded-full transition text-lg shadow-lg shadow-cyan-500/30">

              Apply Now

            </button>

            <button className="border border-cyan-400 text-cyan-300 hover:bg-cyan-400/10 px-10 py-4 rounded-full transition text-lg">

              Contact Team

            </button>

          </div>

        </div>

      </section>




      {/* Footer */}

      <footer className="border-t border-cyan-500/10 mt-32 px-8 py-16 bg-black/20">

        <div className="grid md:grid-cols-3 gap-12">

          {/* Company */}

          <div>

            <h2 className="text-3xl font-bold text-cyan-400">
              SC CARE INDUSTRIES
            </h2>

            <p className="mt-6 text-gray-300 leading-8">
              Premium cleaning products company focused on smart distribution,
              dealer growth and enterprise automation across India.
            </p>

          </div>

          {/* Quick Links */}

          <div>

            <h3 className="text-2xl font-semibold text-cyan-300">
              Quick Links
            </h3>

            <div className="mt-6 flex flex-col gap-4 text-gray-300">

              <a href="/" className="hover:text-cyan-400 transition">
                Home
              </a>

              <a href="/products" className="hover:text-cyan-400 transition">
                Products
              </a>

              <a href="/about" className="hover:text-cyan-400 transition">
                About
              </a>

              <a href="/dealer" className="hover:text-cyan-400 transition">
                Dealer Apply
              </a>

              <a href="/careers" className="hover:text-cyan-400 transition">
                Careers
              </a>

              <a href="/contact" className="hover:text-cyan-400 transition">
                Contact
              </a>

            </div>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-2xl font-semibold text-cyan-300">
              Contact Info
            </h3>

            <div className="mt-6 space-y-5 text-gray-300">

              <p>
                Sadar Bazar, Kelwa Rajsamand,
                Rajasthan - 313334
              </p>

              <p>
                +91 7219975025
              </p>

              <p>
                sccareindustries@gmail.com
              </p>

            </div>

          </div>

        </div>

        {/* Bottom */}

        <a
          href="/admin-login"
          className="hover:text-cyan-400 transition"
        >
          © 2026 SC Care Industries. All Rights Reserved.
        </a>

      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/917219975025"
        target="_blank"
        className="fixed bottom-6 right-6 bg-green-500 hover:bg-green-400 text-white px-5 py-3 rounded-full shadow-2xl shadow-green-500/40 transition-all duration-300 z-50"
      >
        WhatsApp
      </a>

    </main>
  );
}