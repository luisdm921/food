"use client";

import { useCart } from "@/context/CartContext";
import { FaShoppingCart, FaTimes, FaTrash, FaPlus, FaMinus } from "react-icons/fa";
import { IoLogoWhatsapp } from "react-icons/io5";

export default function FloatingCart() {
  const { items, isOpen, totalItems, totalPrice, updateQuantity, removeItem, clearCart, toggleCart, closeCart, generateWhatsAppURL } = useCart();

  const handleSendOrder = () => {
    if (items.length === 0) return;
    const url = generateWhatsAppURL();
    window.open(url, "_blank");
  };

  return (
    <>
      {/* Floating Cart Button */}
      <button
        onClick={toggleCart}
        className="fixed bottom-6 right-6 z-40 bg-primary-500 hover:bg-primary-600 text-white w-16 h-16 rounded-full shadow-lg shadow-primary-500/30 flex items-center justify-center transition-all duration-300 hover:scale-105"
        aria-label="Ver carrito"
      >
        <FaShoppingCart className="text-2xl" />
        {totalItems > 0 && (
          <span className="absolute -top-1 -right-1 bg-golden-400 text-dark-900 text-xs font-bold w-6 h-6 rounded-full flex items-center justify-center">
            {totalItems > 99 ? "99+" : totalItems}
          </span>
        )}
      </button>

      {/* Cart Drawer Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50"
          onClick={closeCart}
        />
      )}

      {/* Cart Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 shadow-2xl transform transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="bg-primary-500 text-white p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <FaShoppingCart className="text-xl" />
            <h2 className="text-lg font-bold">Tu Pedido</h2>
            {totalItems > 0 && (
              <span className="bg-white/20 px-2 py-0.5 rounded-full text-sm">
                {totalItems} productos
              </span>
            )}
          </div>
          <button
            onClick={closeCart}
            className="p-2 hover:bg-white/10 rounded-lg transition-colors"
            aria-label="Cerrar carrito"
          >
            <FaTimes className="text-xl" />
          </button>
        </div>

        {/* Content */}
        <div className="flex flex-col h-[calc(100%-180px)] overflow-hidden">
          {items.length === 0 ? (
            <div className="flex-1 flex flex-col items-center justify-center text-center px-8">
              <div className="text-6xl mb-4">🍔</div>
              <h3 className="text-lg font-bold text-dark-800 mb-2">
                Tu carrito está vacío
              </h3>
              <p className="text-dark-500 text-sm">
                ¡Agrega algunas hamburguesas deliciosas!
              </p>
            </div>
          ) : (
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="bg-dark-50 rounded-xl p-4 flex gap-4"
                >
                  <div className="text-3xl">{item.emoji}</div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-dark-800 truncate">
                      {item.name}
                    </h4>
                    <p className="text-primary-500 font-bold text-sm">
                      ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="w-8 h-8 rounded-lg bg-dark-200 hover:bg-dark-300 flex items-center justify-center text-dark-600 transition-colors"
                      aria-label="Disminuir cantidad"
                    >
                      <FaMinus className="text-xs" />
                    </button>
                    <span className="w-8 text-center font-semibold text-dark-800">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="w-8 h-8 rounded-lg bg-primary-500 hover:bg-primary-600 flex items-center justify-center text-white transition-colors"
                      aria-label="Aumentar cantidad"
                    >
                      <FaPlus className="text-xs" />
                    </button>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-8 h-8 rounded-lg bg-red-100 hover:bg-red-200 flex items-center justify-center text-red-500 transition-colors ml-1"
                      aria-label="Eliminar producto"
                    >
                      <FaTrash className="text-xs" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="absolute bottom-0 left-0 right-0 bg-white border-t border-dark-200 p-4">
          {items.length > 0 && (
            <>
              <div className="flex justify-between items-center mb-4">
                <span className="text-dark-600">Subtotal:</span>
                <span className="text-xl font-bold text-dark-800">
                  ${totalPrice.toFixed(2)} MXN
                </span>
              </div>
              <button
                onClick={handleSendOrder}
                className="w-full bg-green-500 hover:bg-green-600 text-white py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-3 transition-colors"
              >
                <IoLogoWhatsapp className="text-2xl" />
                Enviar Pedido por WhatsApp
              </button>
              <button
                onClick={clearCart}
                className="w-full mt-2 text-dark-500 hover:text-red-500 py-2 text-sm transition-colors"
              >
                Vaciar carrito
              </button>
            </>
          )}
          {items.length === 0 && (
            <button
              onClick={closeCart}
              className="w-full bg-primary-500 hover:bg-primary-600 text-white py-4 rounded-xl font-bold text-lg transition-colors"
            >
              Ver Menú
            </button>
          )}
        </div>
      </div>
    </>
  );
}
