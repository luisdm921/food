"use client";

import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaClock,
  FaFacebookF,
  FaInstagram,
  FaTiktok,
} from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";

const contactInfo = [
  {
    icon: FaMapMarkerAlt,
    title: "Ubicación",
    content: "Av. Principal #123, Col. Centro",
    subContent: "México",
    color: "primary",
  },
  {
    icon: FaPhoneAlt,
    title: "Teléfono",
    content: "844 584 1876",
    subContent: "Llama para ordenar",
    color: "golden",
    href: "tel:+528445841876",
  },
  {
    icon: IoLogoWhatsapp,
    title: "WhatsApp",
    content: "844 584 1876",
    subContent: "Pedidos directos",
    color: "green",
    href: "https://wa.me/528445841876",
  },
  {
    icon: FaClock,
    title: "Horario",
    content: "Lun - Dom",
    subContent: "11:00 AM - 11:00 PM",
    color: "blue",
  },
];

const colorClasses: Record<string, { bg: string; icon: string; border: string }> = {
  primary: { bg: "bg-primary-50", icon: "text-primary-500", border: "border-primary-200" },
  golden: { bg: "bg-golden-50", icon: "text-golden-500", border: "border-golden-200" },
  green: { bg: "bg-green-50", icon: "text-green-500", border: "border-green-200" },
  blue: { bg: "bg-blue-50", icon: "text-blue-500", border: "border-blue-200" },
};

export default function Contact() {
  return (
    <section
      id="contacto"
      className="py-20 bg-gradient-to-br from-dark-900 via-dark-800 to-primary-900"
    >
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-white/10 text-golden-400 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>📍</span> Contacto
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white mb-4">
            ¡Haz tu{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-golden-300 to-primary-400">
              pedido ahora!
            </span>
          </h2>
          <p className="text-dark-300 max-w-2xl mx-auto">
            Contáctanos por WhatsApp o visítanos. ¡Te esperamos con el mejor
            sabor!
          </p>
        </div>

        {/* Contact Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mb-12">
          {contactInfo.map((info, index) => {
            const colors = colorClasses[info.color];
            const Wrapper = info.href ? "a" : "div";
            const wrapperProps = info.href
              ? {
                  href: info.href,
                  target: info.href.startsWith("https") ? "_blank" : undefined,
                  rel: info.href.startsWith("https")
                    ? "noopener noreferrer"
                    : undefined,
                }
              : {};

            return (
              <Wrapper
                key={index}
                {...wrapperProps}
                className={`${colors.bg} ${colors.border} border rounded-2xl p-6 text-center hover:scale-105 transition-transform duration-300 ${
                  info.href ? "cursor-pointer" : ""
                }`}
              >
                <div
                  className={`w-14 h-14 mx-auto rounded-xl bg-white shadow-sm flex items-center justify-center mb-4`}
                >
                  <info.icon className={`text-2xl ${colors.icon}`} />
                </div>
                <h3 className="font-bold text-dark-800 mb-1">{info.title}</h3>
                <p className="text-dark-700 font-semibold">{info.content}</p>
                <p className="text-dark-500 text-sm">{info.subContent}</p>
              </Wrapper>
            );
          })}
        </div>

        {/* CTA */}
        <div className="text-center mb-12">
          <a
            href="https://wa.me/528445841876?text=¡Hola!%20Quiero%20hacer%20un%20pedido%20🍔"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-green-500 hover:bg-green-600 text-white px-10 py-5 rounded-2xl font-bold text-xl transition-all duration-300 hover:scale-105 shadow-lg shadow-green-500/30"
          >
            <IoLogoWhatsapp className="text-3xl" />
            Ordenar por WhatsApp
          </a>
        </div>

        {/* Social Links */}
        <div className="text-center">
          <p className="text-dark-400 text-sm mb-4">Síguenos en redes</p>
          <div className="flex justify-center gap-4">
            <a
              href="#"
              className="w-12 h-12 bg-white/10 hover:bg-primary-500 text-white rounded-xl flex items-center justify-center transition-colors duration-300"
              aria-label="Facebook"
            >
              <FaFacebookF className="text-lg" />
            </a>
            <a
              href="#"
              className="w-12 h-12 bg-white/10 hover:bg-gradient-to-br hover:from-purple-500 hover:to-pink-500 text-white rounded-xl flex items-center justify-center transition-all duration-300"
              aria-label="Instagram"
            >
              <FaInstagram className="text-lg" />
            </a>
            <a
              href="#"
              className="w-12 h-12 bg-white/10 hover:bg-dark-700 text-white rounded-xl flex items-center justify-center transition-colors duration-300"
              aria-label="TikTok"
            >
              <FaTiktok className="text-lg" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
