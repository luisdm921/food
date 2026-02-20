"use client";

import { FaStar } from "react-icons/fa";

const testimonials = [
  {
    name: "María García",
    role: "Cliente frecuente",
    avatar: "👩",
    rating: 5,
    text: "¡Las mejores hamburguesas que he probado! La Don Luis Especial es increíble, la carne súper jugosa y el sabor único. 100% recomendadas.",
  },
  {
    name: "Carlos Rodríguez",
    role: "Fan de los hot dogs",
    avatar: "👨",
    rating: 5,
    text: "Pedí el hot dog con bacon y quedé impresionado. Super rápido el servicio por WhatsApp y llegó calientito. ¡Volveré pronto!",
  },
  {
    name: "Ana Martínez",
    role: "Amante del bacon",
    avatar: "👩‍🦰",
    rating: 5,
    text: "La Bacon Lover es espectacular. Triple tocino y ese queso cheddar derretido... ¡una delicia! Las papas cheddar también increíbles.",
  },
  {
    name: "Roberto Sánchez",
    role: "Pedidos a domicilio",
    avatar: "🧔",
    rating: 5,
    text: "Excelente sistema de pedidos por WhatsApp. Muy fácil ordenar, el pedido llegó en 25 minutos y todo perfecto. Muy recomendado.",
  },
  {
    name: "Laura Hernández",
    role: "Familia feliz",
    avatar: "👩‍👧",
    rating: 5,
    text: "Pedimos para toda la familia y todos quedaron encantados. Los niños aman las malteadas y mis papás las hamburguesas clásicas.",
  },
  {
    name: "Diego López",
    role: "Foodie local",
    avatar: "👨‍🦱",
    rating: 5,
    text: "He probado muchas hamburguesas en la ciudad, pero Don Luis está en otro nivel. La calidad de los ingredientes se nota en cada mordida.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimonios" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-green-100 text-green-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>💬</span> Opiniones
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 mb-4">
            Lo que dicen nuestros{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-golden-500">
              clientes
            </span>
          </h2>
          <p className="text-dark-500 max-w-2xl mx-auto">
            Miles de clientes satisfechos nos respaldan. Lee lo que opinan
            sobre nuestras hamburguesas.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-dark-50 rounded-2xl p-6 hover:shadow-lg transition-shadow duration-300"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <FaStar key={i} className="text-golden-400" />
                ))}
              </div>

              {/* Text */}
              <p className="text-dark-600 mb-6 leading-relaxed text-sm">
                &ldquo;{testimonial.text}&rdquo;
              </p>

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-primary-100 rounded-full flex items-center justify-center text-2xl">
                  {testimonial.avatar}
                </div>
                <div>
                  <p className="font-semibold text-dark-800">
                    {testimonial.name}
                  </p>
                  <p className="text-dark-500 text-sm">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Average Rating */}
        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-4 bg-golden-50 border border-golden-200 rounded-2xl px-8 py-4">
            <div className="text-4xl font-extrabold text-golden-500">4.9</div>
            <div className="text-left">
              <div className="flex gap-1 mb-1">
                {Array.from({ length: 5 }).map((_, i) => (
                  <FaStar key={i} className="text-golden-400" />
                ))}
              </div>
              <p className="text-dark-500 text-sm">
                Basado en +500 opiniones
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
