"use client";

import Link from "next/link";
import { GiHamburger } from "react-icons/gi";
import {
  FaFacebookF,
  FaInstagram,
  FaTiktok,
  FaPhoneAlt,
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";

const socialLinks = [
  { icon: FaFacebookF, href: "#", label: "Facebook" },
  { icon: FaInstagram, href: "#", label: "Instagram" },
  { icon: FaTiktok, href: "#", label: "TikTok" },
  {
    icon: IoLogoWhatsapp,
    href: "https://wa.me/528445841876",
    label: "WhatsApp",
  },
];

const quickLinks = [
  { label: "Inicio", href: "#inicio" },
  { label: "Menú", href: "#menu" },
  { label: "Nosotros", href: "#nosotros" },
  { label: "Opiniones", href: "#testimonios" },
  { label: "Contacto", href: "#contacto" },
];

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-900 text-white">
      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2.5 mb-4">
              <GiHamburger className="text-3xl text-golden-400" />
              <div className="flex flex-col">
                <span className="text-xl font-extrabold text-white">
                  Don Luis
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-primary-400">
                  Burgers
                </span>
              </div>
            </Link>
            <p className="text-dark-300 text-sm leading-relaxed mb-4">
              Las mejores hamburguesas de México. 🍔 Carne 100% fresca, 
              ingredientes de calidad y sabor inigualable.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label}
                  className="w-10 h-10 rounded-xl bg-dark-800 flex items-center justify-center text-dark-400 hover:bg-primary-500 hover:text-white transition-all duration-300"
                >
                  <social.icon className="text-lg" />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-golden-400">
              Enlaces
            </h4>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-dark-300 hover:text-primary-400 transition-colors duration-300 text-sm"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-golden-400">
              Contacto
            </h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <FaMapMarkerAlt className="text-primary-400 mt-1 flex-shrink-0" />
                <span className="text-dark-300 text-sm">
                  Av. Principal #123,<br />
                  Col. Centro, México
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhoneAlt className="text-primary-400 flex-shrink-0" />
                <a
                  href="tel:+528445841876"
                  className="text-dark-300 hover:text-primary-400 transition-colors text-sm"
                >
                  844 584 1876
                </a>
              </li>
              <li className="flex items-center gap-3">
                <IoLogoWhatsapp className="text-primary-400 flex-shrink-0 text-lg" />
                <a
                  href="https://wa.me/528445841876"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-dark-300 hover:text-primary-400 transition-colors text-sm"
                >
                  WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Hours */}
          <div>
            <h4 className="text-lg font-bold mb-4 text-golden-400">
              Horario
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <FaClock className="text-primary-400 mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-white font-medium">Lunes - Viernes</p>
                  <p className="text-dark-300">11:00 AM - 10:00 PM</p>
                </div>
              </li>
              <li className="flex items-start gap-3">
                <FaClock className="text-primary-400 mt-1 flex-shrink-0" />
                <div className="text-sm">
                  <p className="text-white font-medium">Sábado - Domingo</p>
                  <p className="text-dark-300">12:00 PM - 11:00 PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-dark-800">
        <div className="container mx-auto px-4 py-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-center">
            <p className="text-dark-400 text-sm">
              © {currentYear} Don Luis Burgers. Todos los derechos reservados.
            </p>
            <p className="text-dark-500 text-xs">
              🍔 Hecho con amor en México
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
