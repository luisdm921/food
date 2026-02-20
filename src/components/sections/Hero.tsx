"use client";

import Link from "next/link";
import { GiHamburger } from "react-icons/gi";
import { IoLogoWhatsapp } from "react-icons/io5";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900 overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0 burger-pattern" />
      </div>

      {/* Decorative Elements - Hidden on mobile */}
      <div className="hidden md:block absolute top-20 left-10 text-6xl opacity-20 rotate-12">
        🍔
      </div>
      <div className="hidden md:block absolute top-40 right-20 text-5xl opacity-15 -rotate-6">
        🍟
      </div>
      <div className="hidden md:block absolute bottom-32 left-20 text-4xl opacity-10 rotate-12">
        🥤
      </div>
      <div className="hidden md:block absolute bottom-20 right-32 text-5xl opacity-15 -rotate-12">
        🌭
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-20 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-golden-400/10 border border-golden-400/20 text-golden-400 px-4 py-2 rounded-full mb-6">
            <span className="text-lg">🔥</span>
            <span className="text-sm font-medium">
              Las mejores hamburguesas de México
            </span>
          </div>

          {/* Main Title */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-6 leading-tight">
            <span className="block">Sabor que</span>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-golden-300 via-golden-400 to-primary-400">
              enamora
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-dark-300 mb-8 max-w-2xl mx-auto leading-relaxed">
            Hamburguesas artesanales, hot dogs increíbles y papas crujientes.
            <span className="text-primary-400 font-semibold">
              {" "}
              ¡Pide ahora por WhatsApp!
            </span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link
              href="#menu"
              className="inline-flex items-center justify-center gap-3 bg-primary-500 hover:bg-primary-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-primary-500/30"
            >
              <GiHamburger className="text-2xl" />
              Ver Menú
            </Link>
            <a
              href="https://wa.me/528445841876?text=¡Hola!%20Quiero%20hacer%20un%20pedido%20🍔"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/30"
            >
              <IoLogoWhatsapp className="text-2xl" />
              Ordenar Ahora
            </a>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-4 max-w-lg mx-auto">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-golden-400">
                5+
              </div>
              <div className="text-dark-400 text-xs sm:text-sm">
                Años de Sabor
              </div>
            </div>
            <div className="text-center border-x border-dark-700">
              <div className="text-3xl sm:text-4xl font-extrabold text-primary-400">
                10k+
              </div>
              <div className="text-dark-400 text-xs sm:text-sm">
                Clientes Felices
              </div>
            </div>
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-extrabold text-green-400">
                ⭐ 4.9
              </div>
              <div className="text-dark-400 text-xs sm:text-sm">
                Calificación
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-white to-transparent" />
    </section>
  );
}
