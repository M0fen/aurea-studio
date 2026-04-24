"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, Search, User, ShoppingCart, Heart, Plus, Minus, Trash2, X, MessageCircle, Scan, CreditCard, LogIn } from "lucide-react";
import { useStore } from "@/app/components/StoreProvider";
import { formatCOP, COLLECTIONS } from "@/app/lib/data";

/* ═══════════════════════════════════════════════════════════════ */
/*  SITE SHELL — Header + Footer + Global Modals                  */
/* ═══════════════════════════════════════════════════════════════ */
export default function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <CartDrawer />
      <AuthModal />
      <CheckoutModal />
      <Lightbox />
      <ConciergeModal />
    </>
  );
}

/* ─── HEADER ────────────────────────────────────────────────────── */
function SiteHeader() {
  const { user, logout, setAuthOpen, setCartOpen, cartCount, wishlist } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  const searchResults = React.useMemo(() => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    return COLLECTIONS.flatMap(c => c.products).filter(p => 
      p.title.toLowerCase().includes(q) || p.material.toLowerCase().includes(q)
    );
  }, [searchQuery]);

  return (
    <>
      {/* Mobile Fullscreen Menu */}
      <div className={`fixed inset-0 z-[100] bg-white transition-all duration-500 flex flex-col ${menuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"}`}>
        <div className="flex justify-between items-center px-6 py-8 border-b border-gray-100">
          <span className="font-serif text-2xl italic">Menú Principal</span>
          <button onClick={() => setMenuOpen(false)} className="p-2 -mr-2"><X size={28} strokeWidth={1} /></button>
        </div>
        <div className="flex flex-col flex-1 px-6 py-10 gap-8 overflow-y-auto pb-32">
          {COLLECTIONS.map(c => (
            <Link key={c.slug} href={`/colecciones/${c.slug}`} onClick={() => setMenuOpen(false)} className="text-3xl font-serif">
              {c.title}
            </Link>
          ))}
          <div className="w-full h-px bg-gray-100 my-4" />
          <Link href="/perfil" onClick={() => setMenuOpen(false)} className="text-xl font-serif text-gray-500">Mi Perfil</Link>
          <button onClick={() => { setMenuOpen(false); setConciergeOpen(true); }} className="text-xl font-serif text-gray-500 text-left">Agendar Cita</button>
        </div>
      </div>

      {/* Global Search Overlay */}
      {searchOpen && (
        <div className="fixed inset-0 z-[150] bg-white flex flex-col p-6 md:p-12 animate-in fade-in duration-300">
          <div className="flex justify-between items-center mb-10 max-w-[1400px] mx-auto w-full">
            <span className="font-serif text-xl italic text-gray-400">Buscar en Aurea</span>
            <button onClick={() => setSearchOpen(false)} className="text-black hover:text-gray-500 transition-colors"><X size={28} strokeWidth={1} /></button>
          </div>
          <div className="max-w-3xl mx-auto w-full flex-1 flex flex-col">
            <div className="relative mb-12">
              <input 
                autoFocus
                type="text" 
                placeholder="Busca por joya, material o colección..." 
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                className="w-full text-2xl md:text-4xl font-serif border-0 border-b-2 border-gray-200 bg-transparent py-4 focus:ring-0 focus:border-black outline-none placeholder:text-gray-300"
              />
              <Search size={28} className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-300" />
            </div>
            <div className="flex-1 overflow-y-auto">
              {searchQuery.trim() !== "" && searchResults.length === 0 && (
                <p className="text-center text-gray-400 mt-10">No encontramos resultados para "{searchQuery}"</p>
              )}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {searchResults.map(p => (
                  <Link key={p.id} href={`/producto/${p.id}`} onClick={() => setSearchOpen(false)} className="flex gap-4 group items-center">
                    <div className="relative w-20 h-20 bg-gray-50 shrink-0"><Image src={p.image} alt={p.title} fill className="object-cover group-hover:scale-105 transition-transform" /></div>
                    <div>
                      <h4 className="text-base font-serif group-hover:underline decoration-1 underline-offset-4">{p.title}</h4>
                      <p className="text-xs text-gray-500 mt-1">{formatCOP(p.price)}</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Navbar (Minimal on Mobile, Full on Desktop) */}
      <nav className={`fixed top-0 w-full z-50 transition-all duration-500 ${scrolled ? "bg-white/90 backdrop-blur-md shadow-[0_1px_0_0_rgba(0,0,0,0.05)] py-4" : "bg-transparent py-6"}`}>
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 flex justify-between items-center">
          <div className="flex-1 flex items-center gap-6">
            <div className="hidden md:flex gap-7 text-[11px] uppercase tracking-[0.18em] font-light">
              <Link href="/colecciones/alta-joyeria" className="hover:text-gray-500 transition-colors">Alta Joyería</Link>
              <Link href="/colecciones/inversion" className="hover:text-gray-500 transition-colors">Inversión</Link>
              <Link href="/colecciones/el-taller" className="hover:text-gray-500 transition-colors">El Taller</Link>
            </div>
            {/* Logo on mobile is centered, flex-1 helps balance but on mobile we hide left side */}
          </div>
          <div className="flex-1 flex justify-center md:justify-center w-full absolute md:relative left-0 right-0 md:left-auto md:right-auto text-center pointer-events-none md:pointer-events-auto">
            <Link href="/" className="font-serif text-2xl md:text-3xl italic tracking-widest pointer-events-auto">Aurea Studio</Link>
          </div>
          <div className="flex-1 flex justify-end gap-4 md:gap-5 items-center">
            {/* Desktop Actions */}
            <button onClick={() => setSearchOpen(true)} className="hover:text-gray-500 transition-colors hidden md:block"><Search size={19} strokeWidth={1.5} /></button>
            <Link href="/perfil" className="hover:text-gray-500 transition-colors hidden md:flex items-center gap-1.5">
              <User size={19} strokeWidth={1.5} />
            </Link>
            <button className="relative hover:text-gray-500 transition-colors hidden md:block">
              <Heart size={19} strokeWidth={1.5} />
              {wishlist.length > 0 && <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">{wishlist.length}</span>}
            </button>
            <button className="relative hover:text-gray-500 transition-colors hidden md:block" onClick={() => setCartOpen(true)}>
              <ShoppingCart size={19} strokeWidth={1.5} />
              {cartCount > 0 && <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[8px] w-3.5 h-3.5 rounded-full flex items-center justify-center">{cartCount}</span>}
            </button>
            {/* Mobile Actions (e.g. only Cart or hidden completely since Bottom Bar handles it) */}
            <button onClick={() => setSearchOpen(true)} className="md:hidden p-2 -mr-2 text-black"><Search size={22} strokeWidth={1.5} /></button>
          </div>
        </div>
      </nav>

      {/* Mobile Bottom Navigation Bar */}
      <div className="md:hidden fixed bottom-0 left-0 w-full bg-white/90 backdrop-blur-xl border-t border-gray-100 z-50 px-6 py-4 pb-safe flex justify-between items-center shadow-[0_-5px_15px_rgba(0,0,0,0.02)]">
        <button onClick={() => setMenuOpen(true)} className="flex flex-col items-center gap-1 text-gray-500 hover:text-black">
          <Menu size={22} strokeWidth={1.5} />
          <span className="text-[9px] uppercase tracking-widest">Menú</span>
        </button>
        <Link href="/colecciones/alta-joyeria" className="flex flex-col items-center gap-1 text-gray-500 hover:text-black">
          <div className="w-5 h-5 flex items-center justify-center border border-current rounded-sm">
            <div className="w-2.5 h-2.5 bg-current rounded-sm"/>
          </div>
          <span className="text-[9px] uppercase tracking-widest">Joyas</span>
        </Link>
        <Link href="/perfil" className="flex flex-col items-center gap-1 text-gray-500 hover:text-black">
          <User size={22} strokeWidth={1.5} />
          <span className="text-[9px] uppercase tracking-widest">Perfil</span>
        </Link>
        <button className="relative flex flex-col items-center gap-1 text-gray-500 hover:text-black" onClick={() => setCartOpen(true)}>
          <div className="relative">
            <ShoppingCart size={22} strokeWidth={1.5} />
            {cartCount > 0 && <span className="absolute -top-1 -right-2 bg-black text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center border border-white">{cartCount}</span>}
          </div>
          <span className="text-[9px] uppercase tracking-widest">Carrito</span>
        </button>
      </div>
    </>
  );
}

/* ─── FOOTER ────────────────────────────────────────────────────── */
function SiteFooter() {
  return (
    <footer className="bg-white border-t border-gray-100 py-20 px-5 md:px-10">
      <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-14">
        <div className="md:col-span-2">
          <h2 className="font-serif text-3xl italic mb-4">Aurea Studio</h2>
          <p className="text-sm text-gray-500 font-light max-w-md leading-relaxed">Joyas certificadas .925 y Oro 18k/24k. Diseño de vanguardia unido a la tradición orfebre colombiana.</p>
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[11px] uppercase tracking-widest font-semibold mb-1">Colecciones</h4>
          {COLLECTIONS.map(c => <Link key={c.slug} href={`/colecciones/${c.slug}`} className="text-sm text-gray-500 hover:text-black transition-colors">{c.title}</Link>)}
        </div>
        <div className="flex flex-col gap-3">
          <h4 className="text-[11px] uppercase tracking-widest font-semibold mb-1">Soporte</h4>
          {["Contacto", "Envíos", "Políticas", "Cuidado de Joyas"].map(l => <a key={l} href="#" className="text-sm text-gray-500 hover:text-black transition-colors">{l}</a>)}
        </div>
      </div>
      <div className="max-w-[1400px] mx-auto flex flex-col md:flex-row justify-between pt-8 border-t border-gray-100">
        <p className="text-xs text-gray-400 tracking-widest mb-4 md:mb-0">&copy; 2026 Aurea Studio.</p>
        <div className="flex gap-6 text-xs uppercase tracking-widest font-medium">
          <a href="#" className="hover:text-gray-500 transition-colors">Instagram</a>
          <a href="#" className="hover:text-gray-500 transition-colors">Pinterest</a>
          <a href="#" className="hover:text-gray-500 transition-colors">WhatsApp</a>
        </div>
      </div>
    </footer>
  );
}

/* ─── CART DRAWER ────────────────────────────────────────────────── */
function CartDrawer() {
  const { cart, cartOpen, setCartOpen, removeFromCart, updateQty, cartTotal, formatWhatsApp } = useStore() as any;
  if (!cartOpen) return null;
  const sendWA = () => {
    const text = cart.map((i: any) => `${i.qty}x ${i.title} (${formatCOP(i.price)})`).join("%0A");
    window.open(`https://wa.me/573000000000?text=Hola Aurea Studio, deseo finalizar:%0A${text}%0ATotal: ${formatCOP(cartTotal)}`, "_blank");
  };
  return (
    <div className="fixed inset-0 z-[200] bg-black/30 backdrop-blur-sm flex justify-end" onClick={() => setCartOpen(false)}>
      <div className="w-full max-w-md bg-white h-full flex flex-col shadow-2xl" onClick={e => e.stopPropagation()}>
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h3 className="font-serif text-xl">Tu Selección</h3>
          <button onClick={() => setCartOpen(false)}><X size={22} strokeWidth={1.5} /></button>
        </div>
        <div className="flex-1 overflow-y-auto p-6 space-y-5">
          {cart.length === 0 ? <p className="text-gray-400 text-center mt-10 font-light text-sm">Tu carrito está vacío.</p> : cart.map((i: any) => (
            <div key={i.id} className="flex gap-4">
              <div className="relative w-16 h-16 bg-gray-50 shrink-0"><Image src={i.image} alt={i.title} fill className="object-cover" /></div>
              <div className="flex-1 min-w-0">
                <h5 className="text-sm font-medium truncate">{i.title}</h5>
                <p className="text-xs text-gray-500 mt-0.5">{formatCOP(i.price)}</p>
                <div className="flex items-center gap-3 mt-2">
                  <div className="flex items-center border border-gray-200">
                    <button onClick={() => updateQty(i.id, -1)} className="p-1 px-1.5 hover:bg-gray-50"><Minus size={12} /></button>
                    <span className="text-xs px-2">{i.qty}</span>
                    <button onClick={() => updateQty(i.id, 1)} className="p-1 px-1.5 hover:bg-gray-50"><Plus size={12} /></button>
                  </div>
                  <button onClick={() => removeFromCart(i.id)} className="text-gray-300 hover:text-red-500 transition-colors"><Trash2 size={14} /></button>
                </div>
              </div>
            </div>
          ))}
        </div>
        {cart.length > 0 && (
          <div className="p-6 border-t border-gray-100 bg-gray-50/50">
            <div className="flex justify-between mb-4"><span className="font-medium text-sm">Total</span><span className="font-serif text-lg">{formatCOP(cartTotal)}</span></div>
            <button onClick={sendWA} className="w-full bg-black text-white py-3.5 font-serif text-sm hover:bg-gray-800 transition-colors">Finalizar Pedido (WhatsApp)</button>
          </div>
        )}
      </div>
    </div>
  );
}

/* ─── AUTH MODAL ─────────────────────────────────────────────────── */
function AuthModal() {
  const { authOpen, setAuthOpen, login } = useStore();
  if (!authOpen) return null;
  return (
    <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setAuthOpen(false)}>
      <div className="bg-white w-full max-w-sm p-10 text-center shadow-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={() => setAuthOpen(false)} className="absolute top-4 right-4 text-gray-300 hover:text-black"><X size={18} /></button>
        <h3 className="font-serif text-2xl mb-2">Acceso Exclusivo</h3>
        <p className="text-xs text-gray-500 mb-8 font-light">Guarda tus selecciones y accede a colecciones privadas.</p>
        <button onClick={login} className="w-full flex items-center justify-center gap-3 border border-black py-3 hover:bg-gray-50 transition-colors">
          <LogIn size={16} strokeWidth={1.5} /><span className="text-xs uppercase tracking-widest font-medium">Acceder con Google</span>
        </button>
      </div>
    </div>
  );
}

/* ─── CHECKOUT MODAL ─────────────────────────────────────────────── */
function CheckoutModal() {
  const { checkoutProduct: p, setCheckoutProduct, addToCart } = useStore();
  if (!p) return null;
  const waLink = `https://wa.me/573000000000?text=${encodeURIComponent(`Hola, me interesa personalizar: ${p.title}`)}`;
  return (
    <div className="fixed inset-0 z-[200] bg-black/50 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setCheckoutProduct(null)}>
      <div className="bg-white w-full max-w-3xl flex flex-col md:flex-row shadow-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={() => setCheckoutProduct(null)} className="absolute top-4 right-4 z-10 text-gray-300 hover:text-black"><X size={22} /></button>
        <div className="w-full md:w-2/5 bg-gray-50 relative min-h-[220px] md:min-h-[400px]">
          <Image src={p.image} alt={p.title} fill className="object-cover mix-blend-multiply p-8" />
        </div>
        <div className="w-full md:w-3/5 p-8 md:p-10 flex flex-col justify-center">
          <h3 className="font-serif text-2xl mb-1">{p.title}</h3>
          <p className="text-lg font-medium mb-6 pb-6 border-b border-gray-100">{formatCOP(p.price)}</p>
          <div className="space-y-3">
            <a href={waLink} target="_blank" rel="noopener noreferrer" className="w-full bg-black text-white p-4 flex gap-4 text-left hover:bg-gray-900 transition-colors items-start">
              <MessageCircle size={20} className="shrink-0 mt-0.5" strokeWidth={1.5} />
              <div><span className="block font-serif text-base mb-0.5">Personalizar con el Maestro</span><span className="block text-[11px] text-gray-400">Diseña a medida, ajusta tallas y materiales vía WhatsApp.</span></div>
            </a>
            <button className="w-full bg-white border border-gray-200 p-4 flex gap-4 text-left hover:border-black transition-colors items-start">
              <Scan size={20} className="shrink-0 mt-0.5 text-gray-500" strokeWidth={1.5} />
              <div><span className="block font-serif text-base mb-0.5">Nequi / Transfiya (PSE)</span><span className="block text-[11px] text-gray-500">Pago inmediato sin comisiones. Transferencia directa.</span></div>
            </button>
            <button className="w-full bg-white border border-gray-200 p-4 flex gap-4 text-left hover:border-black transition-colors items-start">
              <CreditCard size={20} className="shrink-0 mt-0.5 text-gray-500" strokeWidth={1.5} />
              <div><span className="block font-serif text-base mb-0.5">Stripe (Global)</span><span className="block text-[11px] text-gray-500">Tarjeta de crédito internacional (USD/COP).</span></div>
            </button>
            <button onClick={() => addToCart(p)} className="w-full pt-3 text-sm text-gray-400 hover:text-black transition-colors underline underline-offset-4">Añadir al carrito</button>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── LIGHTBOX ───────────────────────────────────────────────────── */
function Lightbox() {
  const { lightbox: p, setLightbox, addToCart } = useStore();
  if (!p) return null;
  return (
    <div className="fixed inset-0 z-[300] bg-white/80 backdrop-blur-xl flex items-center justify-center p-4 md:p-12" onClick={() => setLightbox(null)}>
      <button className="absolute top-6 right-6 text-black/40 hover:text-black z-10"><X size={28} strokeWidth={1} /></button>
      <div className="w-full max-w-4xl flex flex-col md:flex-row gap-8 items-center" onClick={e => e.stopPropagation()}>
        <div className="relative w-full aspect-square md:w-2/3 shadow-2xl"><Image src={p.image} alt={p.title} fill className="object-cover" /></div>
        <div className="w-full md:w-1/3 text-center md:text-left">
          <h3 className="font-serif text-3xl mb-2">{p.title}</h3>
          <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">{p.material}</p>
          <p className="text-xl font-medium mb-6">{formatCOP(p.price)}</p>
          <div className="space-y-3">
            <button onClick={() => { setLightbox(null); addToCart(p); }} className="w-full bg-black text-white font-serif py-3 px-8 hover:bg-gray-800 transition-colors text-sm">Añadir al carrito</button>
            <Link href={`/producto/${p.id}`} onClick={() => setLightbox(null)} className="block w-full border border-black text-black font-serif py-3 px-8 hover:bg-gray-50 transition-colors text-sm text-center">Ver Detalles</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── CONCIERGE MODAL ────────────────────────────────────────────── */
function ConciergeModal() {
  const { conciergeOpen, setConciergeOpen } = useStore();
  if (!conciergeOpen) return null;
  return (
    <div className="fixed inset-0 z-[400] bg-black/60 backdrop-blur-md flex items-center justify-center p-4" onClick={() => setConciergeOpen(false)}>
      <div className="bg-white w-full max-w-lg p-10 shadow-2xl relative" onClick={e => e.stopPropagation()}>
        <button onClick={() => setConciergeOpen(false)} className="absolute top-4 right-4 text-gray-300 hover:text-black"><X size={22} strokeWidth={1.5} /></button>
        
        <div className="text-center mb-8">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 block mb-2">Servicio Exclusivo</span>
          <h3 className="font-serif text-3xl">Cita Privada</h3>
          <p className="text-sm text-gray-500 font-light mt-4">Un maestro joyero le guiará a través de nuestras colecciones, opciones de personalización y metales preciosos.</p>
        </div>

        <div className="space-y-4">
          <button className="w-full flex items-center justify-center gap-3 border border-black py-4 hover:bg-black hover:text-white transition-colors">
            <span className="text-xs uppercase tracking-widest font-medium">Videollamada con Asesor</span>
          </button>
          <button className="w-full flex items-center justify-center gap-3 border border-gray-200 py-4 hover:border-black transition-colors">
            <span className="text-xs uppercase tracking-widest font-medium">Cita en Boutique (Bogotá)</span>
          </button>
        </div>

        <p className="text-[10px] text-center text-gray-400 mt-8">Al agendar, nuestro equipo de conserjería se pondrá en contacto en menos de 2 horas para confirmar disponibilidad.</p>
      </div>
    </div>
  );
}
