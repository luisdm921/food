"use client";

import { useState } from "react";
import { useCart, MenuItem } from "@/context/CartContext";
import { FaPlus, FaCheck } from "react-icons/fa";
import { GiHamburger, GiSausage, GiFrenchFries } from "react-icons/gi";
import { BiDrink } from "react-icons/bi";
import { MdIcecream } from "react-icons/md";

const categories = [
  { id: "hamburguesas", label: "Hamburguesas", icon: GiHamburger, emoji: "🍔" },
  { id: "hotdogs", label: "Hot Dogs", icon: GiSausage, emoji: "🌭" },
  { id: "papas", label: "Papas", icon: GiFrenchFries, emoji: "🍟" },
  { id: "bebidas", label: "Bebidas", icon: BiDrink, emoji: "🥤" },
  { id: "postres", label: "Postres", icon: MdIcecream, emoji: "🍦" },
];

const menuItems: MenuItem[] = [
  // Hamburguesas
  {
    id: "burger-clasica",
    name: "Hamburguesa Clásica",
    description: "Carne de res 150g, queso americano, lechuga, tomate, cebolla y salsa especial",
    price: 85,
    category: "hamburguesas",
    emoji: "🍔",
  },
  {
    id: "burger-doble",
    name: "Hamburguesa Doble",
    description: "Doble carne 300g, doble queso, tocino crujiente, lechuga y salsa BBQ",
    price: 125,
    category: "hamburguesas",
    emoji: "🍔",
  },
  {
    id: "burger-bacon",
    name: "Bacon Lover",
    description: "Carne 150g, triple tocino, queso cheddar, aros de cebolla y salsa ranch",
    price: 110,
    category: "hamburguesas",
    emoji: "🥓",
  },
  {
    id: "burger-especial",
    name: "Don Luis Especial",
    description: "Carne 200g, queso suizo, champiñones, jalapeños, aguacate y salsa secreta",
    price: 145,
    category: "hamburguesas",
    emoji: "⭐",
  },
  {
    id: "burger-pollo",
    name: "Hamburguesa de Pollo",
    description: "Pechuga empanizada, queso americano, lechuga, tomate y mayonesa chipotle",
    price: 95,
    category: "hamburguesas",
    emoji: "🐔",
  },
  
  // Hot Dogs
  {
    id: "hotdog-clasico",
    name: "Hot Dog Clásico",
    description: "Salchicha premium, mostaza, ketchup, cebolla picada y pepinillos",
    price: 55,
    category: "hotdogs",
    emoji: "🌭",
  },
  {
    id: "hotdog-bacon",
    name: "Hot Dog con Bacon",
    description: "Salchicha envuelta en tocino, queso cheddar derretido y jalapeños",
    price: 75,
    category: "hotdogs",
    emoji: "🥓",
  },
  {
    id: "hotdog-chicago",
    name: "Chicago Style",
    description: "Salchicha de res, mostaza, cebolla, pepinillos, tomate y chile sport",
    price: 70,
    category: "hotdogs",
    emoji: "🌭",
  },
  
  // Papas
  {
    id: "papas-clasicas",
    name: "Papas Clásicas",
    description: "Papas fritas crujientes con sal",
    price: 35,
    category: "papas",
    emoji: "🍟",
  },
  {
    id: "papas-grandes",
    name: "Papas Grandes",
    description: "Porción grande de papas fritas crujientes",
    price: 50,
    category: "papas",
    emoji: "🍟",
  },
  {
    id: "papas-cheddar",
    name: "Papas Cheddar & Bacon",
    description: "Papas bañadas en queso cheddar con trocitos de tocino",
    price: 65,
    category: "papas",
    emoji: "🧀",
  },
  {
    id: "papas-loaded",
    name: "Loaded Fries",
    description: "Papas con carne molida, queso, crema, guacamole y pico de gallo",
    price: 95,
    category: "papas",
    emoji: "🔥",
  },
  
  // Bebidas
  {
    id: "refresco",
    name: "Refresco",
    description: "Coca-Cola, Sprite, Fanta o agua mineral 600ml",
    price: 25,
    category: "bebidas",
    emoji: "🥤",
  },
  {
    id: "limonada",
    name: "Limonada Natural",
    description: "Limonada fresca preparada al momento",
    price: 30,
    category: "bebidas",
    emoji: "🍋",
  },
  {
    id: "malteada",
    name: "Malteada",
    description: "Chocolate, vainilla o fresa con crema batida",
    price: 55,
    category: "bebidas",
    emoji: "🥛",
  },
  
  // Postres
  {
    id: "helado",
    name: "Helado",
    description: "Copa de helado de chocolate, vainilla o fresa",
    price: 40,
    category: "postres",
    emoji: "🍦",
  },
  {
    id: "brownie",
    name: "Brownie con Helado",
    description: "Brownie caliente de chocolate con bola de helado y chocolate",
    price: 65,
    category: "postres",
    emoji: "🍫",
  },
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("hamburguesas");
  const [addedItems, setAddedItems] = useState<Set<string>>(new Set());
  const { addItem } = useCart();

  const filteredItems = menuItems.filter(
    (item) => item.category === activeCategory
  );

  const handleAddToCart = (item: MenuItem) => {
    addItem(item);
    setAddedItems((prev) => new Set(prev).add(item.id));
    
    setTimeout(() => {
      setAddedItems((prev) => {
        const next = new Set(prev);
        next.delete(item.id);
        return next;
      });
    }, 1500);
  };

  return (
    <section id="menu" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="inline-flex items-center gap-2 bg-primary-100 text-primary-600 px-4 py-2 rounded-full text-sm font-semibold mb-4">
            <span>🍔</span> Nuestro Menú
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-dark-900 mb-4">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-500 to-golden-500">
              Deliciosas
            </span>{" "}
            opciones
          </h2>
          <p className="text-dark-500 max-w-2xl mx-auto">
            Elige tus favoritos y agrégalos al carrito. ¡Tu pedido llegará
            directo a WhatsApp!
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-semibold text-sm transition-all duration-300 ${
                activeCategory === cat.id
                  ? "bg-primary-500 text-white shadow-lg shadow-primary-500/30"
                  : "bg-dark-100 text-dark-600 hover:bg-dark-200"
              }`}
            >
              <cat.icon className="text-lg" />
              <span className="hidden sm:inline">{cat.label}</span>
              <span className="sm:hidden">{cat.emoji}</span>
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              className="bg-white border border-dark-200 rounded-2xl overflow-hidden hover:shadow-xl hover:border-primary-300 transition-all duration-300 group"
            >
              {/* Emoji Placeholder */}
              <div className="h-36 bg-gradient-to-br from-dark-50 to-dark-100 flex items-center justify-center text-6xl group-hover:scale-110 transition-transform duration-300">
                {item.emoji}
              </div>

              {/* Content */}
              <div className="p-4">
                <h3 className="font-bold text-dark-800 text-lg mb-1">
                  {item.name}
                </h3>
                <p className="text-dark-500 text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-primary-500">
                    ${item.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(item)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      addedItems.has(item.id)
                        ? "bg-green-500 text-white"
                        : "bg-primary-500 hover:bg-primary-600 text-white"
                    }`}
                    aria-label={`Agregar ${item.name} al carrito`}
                  >
                    {addedItems.has(item.id) ? (
                      <FaCheck className="text-lg" />
                    ) : (
                      <FaPlus className="text-lg" />
                    )}
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
