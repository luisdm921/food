"use client";

import { GiHamburger, GiCookingPot, GiHeartInside } from "react-icons/gi";
import { FaLeaf, FaTruck } from "react-icons/fa";
import { MdTimer } from "react-icons/md";

const features = [
  {
    icon: GiHamburger,
    title: "Ingredientes Frescos",
    description: "Carne 100% de res, vegetales del día y pan recién horneado.",
    color: "primary",
  },
  {
    icon: GiCookingPot,
    title: "Preparación Artesanal",
    description: "Cada hamburguesa es preparada al momento con nuestra receta especial.",
    color: "golden",
  },
  {
    icon: MdTimer,
    title: "Rápido y Delicioso",
    description: "Tu pedido listo en minutos sin sacrificar calidad ni sabor.",
    color: "green",
  },
  {
    icon: FaLeaf,
    title: "Opciones Saludables",
    description: "También tenemos opciones más ligeras y ensaladas frescas.",
    color: "emerald",
  },
  {
    icon: GiHeartInside,
    title: "Hecho con Amor",
    description: "Más de 5 años sirviendo a la comunidad con dedicación.",
    color: "red",
  },
  {
    icon: FaTruck,
    title: "Entrega a Domicilio",
    description: "Disfruta tu comida favorita sin salir de casa.",
    color: "blue",
  },
];

const colorClasses: Record<string, { bg: string; text: string; icon: string }> = {
  primary: { bg: "bg-primary-100", text: "text-primary-600", icon: "text-primary-500" },
  golden: { bg: "bg-golden-100", text: "text-golden-600", icon: "text-golden-500" },
  green: { bg: "bg-green-100", text: "text-green-600", icon: "text-green-500" },
  emerald: { bg: "bg-emerald-100", text: "text-emerald-600", icon: "text-emerald-500" },
  red: { bg: "bg-red-100", text: "text-red-600", icon: "text-red-500" },
  blue: { bg: "bg-blue-100", text: "text-blue-600", icon: "text-blue-500" },
};

export default function About() {
  return (
    <section id="nosotros" className="py-20 bg-dark-50">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 bg-golden-100 text-golden-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>⭐</span> Sobre Nosotros
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 mb-4">
            ¿Por qué elegir{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-golden-500">
              Don Luis?
            </span>
          </h2>
          <p className="text-dark-500 max-w-2xl mx-auto">
            Somos una familia apasionada por la buena comida. Desde 2019,
            servimos las mejores hamburguesas con ingredientes de la más alta
            calidad.
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color];
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 hover:shadow-xl transition-shadow duration-300 border border-dark-100"
              >
                <div
                  className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}
                >
                  <feature.icon className={`text-2xl ${colors.icon}`} />
                </div>
                <h3 className="text-lg font-bold text-dark-800 mb-2">
                  {feature.title}
                </h3>
                <p className="text-dark-500 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>

        {/* Story Section */}
        <div className="mt-16 max-w-4xl mx-auto text-center">
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-dark-100">
            <div className="text-6xl mb-6">👨‍🍳</div>
            <h3 className="text-2xl md:text-3xl font-bold text-dark-800 mb-4">
              Nuestra Historia
            </h3>
            <p className="text-dark-600 leading-relaxed mb-6">
              Don Luis Burgers nació en 2019 con una simple misión: crear la
              hamburguesa perfecta. Con una receta familiar transmitida por
              generaciones y una pasión inquebrantable por la calidad, abrimos
              nuestras puertas para compartir nuestro amor por la comida con
              toda la comunidad.
            </p>
            <p className="text-dark-600 leading-relaxed">
              Hoy, después de más de 10,000 clientes satisfechos, seguimos
              comprometidos con la misma calidad del primer día.{" "}
              <span className="text-primary-500 font-semibold">
                ¡Gracias por ser parte de nuestra familia!
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
