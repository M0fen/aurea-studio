"use client";

import { useState } from "react";
import Image from "next/image";
import { useStore } from "@/app/components/StoreProvider";
import { COLLECTIONS, formatCOP, type Product } from "@/app/lib/data";

const TABS = ["Información Personal", "Mis Direcciones", "Mi Selección", "Historial de Pedidos"] as const;

export default function ProfilePage() {
  const { user, login, logout, wishlist, toggleWish, setCheckoutProduct } = useStore();
  const [activeTab, setActiveTab] = useState<string>(TABS[0]);

  const allProducts = COLLECTIONS.flatMap(c => c.products);
  const wishedProducts = allProducts.filter(p => wishlist.includes(p.id));

  if (!user) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[70vh] pt-24 px-6 text-center">
        <h2 className="font-serif text-3xl md:text-4xl mb-4">El Salón Privado</h2>
        <p className="text-sm text-gray-500 font-light mb-8 max-w-sm">Inicia sesión para acceder a tu selección de joyas, historial de pedidos y configuración de cuenta.</p>
        <button onClick={login} className="bg-black text-white px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-gray-800 transition-colors">Acceder con Google</button>
      </div>
    );
  }

  return (
    <div className="pt-28 pb-20 px-5 md:px-10 max-w-[1200px] mx-auto">
      <div className="mb-12">
        <h2 className="font-serif text-3xl md:text-4xl mb-2">El Salón Privado</h2>
        <p className="text-sm text-gray-400 font-light">Bienvenido, {user.name}</p>
      </div>

      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar */}
        <aside className="md:w-56 shrink-0">
          <nav className="flex flex-row md:flex-col gap-1 overflow-x-auto md:overflow-visible pb-2 md:pb-0">
            {TABS.map(tab => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-left text-sm py-2.5 px-3 md:px-0 whitespace-nowrap transition-colors border-b-2 md:border-b-0 md:border-l-2 md:pl-4 ${activeTab === tab ? "border-black text-black font-medium" : "border-transparent text-gray-400 hover:text-black"}`}
              >
                {tab}
              </button>
            ))}
            <button onClick={logout} className="text-sm text-gray-400 hover:text-red-500 transition-colors mt-4 md:mt-8 text-left md:pl-4">Cerrar sesión</button>
          </nav>
        </aside>

        {/* Panel */}
        <div className="flex-1 min-w-0">
          {activeTab === "Información Personal" && (
            <div className="space-y-8 max-w-lg">
              <h3 className="font-serif text-xl mb-6">Datos Personales</h3>
              {[
                { label: "Nombre completo", val: user.name },
                { label: "Correo electrónico", val: user.email },
                { label: "Teléfono", val: "+57 300 000 0000" },
              ].map(f => (
                <div key={f.label}>
                  <label className="text-[10px] uppercase tracking-widest text-gray-400 block mb-2">{f.label}</label>
                  <input type="text" defaultValue={f.val} className="w-full border-0 border-b border-gray-200 py-2 text-sm focus:ring-0 focus:border-black bg-transparent outline-none" />
                </div>
              ))}
              <button className="bg-black text-white px-8 py-3 text-xs uppercase tracking-widest mt-4 hover:bg-gray-800 transition-colors">Guardar</button>
            </div>
          )}

          {activeTab === "Mis Direcciones" && (
            <div className="space-y-8 max-w-lg">
              <h3 className="font-serif text-xl mb-6">Direcciones de Envío</h3>
              <div className="border border-dashed border-gray-200 p-8 text-center">
                <p className="text-sm text-gray-400 font-light mb-4">No tienes direcciones guardadas.</p>
                <button className="text-xs uppercase tracking-widest border border-black px-6 py-2 hover:bg-black hover:text-white transition-colors">Añadir Dirección</button>
              </div>
            </div>
          )}

          {activeTab === "Mi Selección" && (
            <div>
              <h3 className="font-serif text-xl mb-6">Joyas Favoritas ({wishedProducts.length})</h3>
              {wishedProducts.length === 0 ? (
                <p className="text-sm text-gray-400 font-light">Aún no has guardado ninguna pieza.</p>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {wishedProducts.map(p => (
                    <div key={p.id} className="flex gap-4 items-center border border-gray-100 p-4">
                      <div className="relative w-20 h-20 bg-gray-50 shrink-0"><Image src={p.image} alt={p.title} fill className="object-cover" /></div>
                      <div className="flex-1">
                        <h5 className="text-sm font-medium">{p.title}</h5>
                        <p className="text-xs text-gray-500 mt-0.5">{formatCOP(p.price)}</p>
                        <div className="flex gap-3 mt-2">
                          <button onClick={() => setCheckoutProduct(p)} className="text-[10px] uppercase tracking-widest underline underline-offset-4">Adquirir</button>
                          <button onClick={() => toggleWish(p.id)} className="text-[10px] uppercase tracking-widest text-gray-400 hover:text-red-500">Eliminar</button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {activeTab === "Historial de Pedidos" && (
            <div>
              <h3 className="font-serif text-xl mb-6">Pedidos Recientes</h3>
              <div className="border border-dashed border-gray-200 p-8 text-center">
                <p className="text-sm text-gray-400 font-light">No tienes pedidos aún. Comienza explorando nuestras colecciones.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
