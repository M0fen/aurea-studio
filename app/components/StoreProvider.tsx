"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import type { Product, CartItem } from "@/app/lib/data";

type StoreCtx = {
  /* Auth */
  user: { name: string; email: string } | null;
  login: () => void;
  logout: () => void;
  /* Cart */
  cart: CartItem[];
  addToCart: (p: Product, engraving?: string) => void;
  removeFromCart: (id: number, engraving?: string) => void;
  updateQty: (id: number, delta: number, engraving?: string) => void;
  cartTotal: number;
  cartCount: number;
  /* Wishlist */
  wishlist: number[];
  toggleWish: (id: number) => void;
  isWished: (id: number) => boolean;
  /* UI Modals */
  cartOpen: boolean;
  setCartOpen: (v: boolean) => void;
  authOpen: boolean;
  setAuthOpen: (v: boolean) => void;
  checkoutProduct: Product | null;
  setCheckoutProduct: (p: Product | null) => void;
  lightbox: Product | null;
  setLightbox: (p: Product | null) => void;
  conciergeOpen: boolean;
  setConciergeOpen: (v: boolean) => void;
};

const Ctx = createContext<StoreCtx | null>(null);
export const useStore = () => { const c = useContext(Ctx); if (!c) throw new Error("useStore must be inside StoreProvider"); return c; };

export default function StoreProvider({ children }: { children: ReactNode }) {
  const [mounted, setMounted] = useState(false);
  const [user, setUser] = useState<{ name: string; email: string } | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<number[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [checkoutProduct, setCheckoutProduct] = useState<Product | null>(null);
  const [lightbox, setLightbox] = useState<Product | null>(null);
  const [conciergeOpen, setConciergeOpen] = useState(false);

  // Hydrate from localStorage
  useEffect(() => {
    try {
      const c = localStorage.getItem("aurea_cart");
      const w = localStorage.getItem("aurea_wish");
      const u = localStorage.getItem("aurea_user");
      if (c) setCart(JSON.parse(c));
      if (w) setWishlist(JSON.parse(w));
      if (u) setUser(JSON.parse(u));
    } catch {}
    setMounted(true);
  }, []);

  // Persist
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem("aurea_cart", JSON.stringify(cart));
    localStorage.setItem("aurea_wish", JSON.stringify(wishlist));
    if (user) localStorage.setItem("aurea_user", JSON.stringify(user));
    else localStorage.removeItem("aurea_user");
  }, [cart, wishlist, user, mounted]);

  // Lock scroll when modals open
  useEffect(() => {
    document.body.style.overflow = (cartOpen || authOpen || checkoutProduct || lightbox || conciergeOpen) ? "hidden" : "";
  }, [cartOpen, authOpen, checkoutProduct, lightbox, conciergeOpen]);

  const login = () => { setUser({ name: "Cliente VIP", email: "vip@aureastudio.com" }); setAuthOpen(false); };
  const logout = () => setUser(null);

  const addToCart = (p: Product, engraving?: string) => {
    setCart(prev => {
      // Find item with same id AND same engraving
      const exists = prev.find(i => i.id === p.id && i.engraving === engraving);
      return exists 
        ? prev.map(i => (i.id === p.id && i.engraving === engraving) ? { ...i, qty: i.qty + 1 } : i) 
        : [...prev, { ...p, qty: 1, engraving }];
    });
    setCheckoutProduct(null);
    setCartOpen(true);
  };
  const removeFromCart = (id: number) => setCart(prev => prev.filter(i => i.id !== id));
  const updateQty = (id: number, d: number) => setCart(prev => prev.map(i => i.id === id ? { ...i, qty: Math.max(1, i.qty + d) } : i));

  const toggleWish = (id: number) => setWishlist(prev => prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]);
  const isWished = (id: number) => wishlist.includes(id);

  const cartTotal = cart.reduce((s, i) => s + i.price * i.qty, 0);
  const cartCount = cart.reduce((s, i) => s + i.qty, 0);

  if (!mounted) return null;

  return (
    <Ctx.Provider value={{ user, login, logout, cart, addToCart, removeFromCart, updateQty, cartTotal, cartCount, wishlist, toggleWish, isWished, cartOpen, setCartOpen, authOpen, setAuthOpen, checkoutProduct, setCheckoutProduct, lightbox, setLightbox, conciergeOpen, setConciergeOpen }}>
      {children}
    </Ctx.Provider>
  );
}
