"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { FaBars, FaTimes, FaPhoneAlt } from "react-icons/fa";
import { GiHamburger } from "react-icons/gi";

const navLinks = [
  { href: "#inicio", label: "Inicio" },
  { href: "#menu", label: "Menú" },
  { href: "#nosotros", label: "Nosotros" },
  { href: "#testimonios", label: "Opiniones" },
  { href: "#contacto", label: "Contacto" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = isMobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileOpen]);

  return (
    <>
      {/* Mobile Menu */}
      {isMobileOpen && (
        <div className="lg:hidden fixed inset-0 z-[100] bg-gradient-to-br from-primary-600 via-primary-500 to-golden-500">
          <button
            onClick={() => setIsMobileOpen(false)}
            className="absolute top-4 right-4 z-[110] p-3 rounded-xl bg-white/10"
            aria-label="Close menu"
          >
            <FaTimes className="text-2xl text-white" />
          </button>

          <div className="flex flex-col items-center justify-center h-full gap-6 px-8">
            <div className="absolute top-20 right-8 text-primary-300/20 text-5xl">
              🍔
            </div>
            <div className="absolute bottom-20 left-8 text-primary-300/20 text-4xl">
              🍟
            </div>

            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileOpen(false)}
                className="text-white text-2xl font-bold hover:text-golden-200 transition-colors"
              >
                {link.label}
              </Link>
            ))}

            <div className="mt-6">
              <a
                href="tel:+528445841876"
                className="flex items-center gap-3 bg-white text-primary-600 px-8 py-4 rounded-2xl font-bold text-lg"
              >
                <FaPhoneAlt />
                844 584 1876
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-white shadow-lg shadow-dark-900/10 py-2"
            : "bg-transparent py-4"
        }`}
      >
        <nav className="container mx-auto px-4">
          <div className="flex justify-between items-center">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2.5 group">
              <div className="relative">
                <GiHamburger
                  className={`text-3xl transition-colors duration-300 ${
                    isScrolled ? "text-primary-500" : "text-golden-400"
                  }`}
                />
              </div>
              <div className="flex flex-col">
                <span
                  className={`text-xl font-extrabold transition-colors duration-300 ${
                    isScrolled ? "text-dark-800" : "text-white"
                  }`}
                >
                  Don Luis
                </span>
                <span
                  className={`text-[10px] font-bold uppercase tracking-widest transition-colors duration-300 ${
                    isScrolled ? "text-primary-500" : "text-golden-300"
                  }`}
                >
                  Burgers
                </span>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-300 hover:bg-primary-500/10 ${
                    isScrolled
                      ? "text-dark-600 hover:text-primary-600"
                      : "text-white/85 hover:text-white"
                  }`}
                >
                  {link.label}
                </Link>
              ))}

              <a
                href="tel:+528445841876"
                className="ml-3 flex items-center gap-2 bg-primary-500 hover:bg-primary-600 text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors duration-300"
              >
                <FaPhoneAlt className="text-xs" />
                844 584 1876
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              onClick={() => setIsMobileOpen(true)}
              className={`lg:hidden p-2.5 rounded-xl ${
                isScrolled ? "bg-dark-100" : "bg-white/10"
              }`}
              aria-label="Open menu"
            >
              <FaBars
                className={`text-xl ${
                  isScrolled ? "text-dark-700" : "text-white"
                }`}
              />
            </button>
          </div>
        </nav>
      </header>
    </>
  );
}
