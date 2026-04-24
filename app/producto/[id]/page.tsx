"use client";

import { use, useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { COLLECTIONS, formatCOP } from "@/app/lib/data";
import { useStore } from "@/app/components/StoreProvider";
import Reviews from "@/app/components/Reviews";
import ImageMagnifier from "@/app/components/ImageMagnifier";
import { motion, AnimatePresence } from "framer-motion";

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const product = COLLECTIONS.flatMap(c => c.products).find(p => p.id.toString() === id);
  if (!product) return { title: "Producto no encontrado" };
  return {
    title: `${product.title} | Aurea Studio`,
    description: `Descubre ${product.title} en ${product.material}. Joyería de lujo forjada para la eternidad.`,
  };
}

export default function ProductPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { addToCart, toggleWish, isWished } = useStore();

  const allProducts = COLLECTIONS.flatMap(c => c.products);
  const product = allProducts.find(p => p.id.toString() === id);

  if (!product) return notFound();

  const liked = isWished(product.id);
  const relatedProducts = allProducts.filter(p => p.id !== product.id && p.material === product.material).slice(0, 4);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    "name": product.title,
    "image": product.image,
    "description": `Joya de lujo: ${product.title} elaborada en ${product.material}.`,
    "offers": {
      "@type": "Offer",
      "priceCurrency": "COP",
      "price": product.price,
      "availability": "https://schema.org/InStock",
      "url": `https://aureastudio.com/producto/${product.id}`
    }
  };

  return (
    <div className="pt-24 pb-20 min-h-screen bg-white">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <div className="max-w-[1400px] mx-auto px-5 md:px-10">
        
        {/* Breadcrumb */}
        <Link href="/colecciones/alta-joyeria" className="inline-flex items-center text-[10px] tracking-[0.2em] uppercase text-gray-400 hover:text-black transition-colors mb-10">
          <ArrowLeft size={12} className="mr-2" /> Volver a la colección
        </Link>

        {/* PDP Layout */}
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-24">
          
          {/* Imagenes */}
          <div className="w-full lg:w-3/5">
            <ImageMagnifier src={product.image} alt={product.title} />
          </div>

          {/* Detalles */}
          <div className="w-full lg:w-2/5 flex flex-col justify-center">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-4">{product.material}</span>
            <h1 className="font-serif text-3xl md:text-5xl mb-4">{product.title}</h1>
            <p className="text-xl md:text-2xl font-light mb-8">{formatCOP(product.price)}</p>

            <p className="text-sm text-gray-500 leading-relaxed font-light mb-8">
              Forjada con los más altos estándares de orfebrería, esta pieza es un testimonio de lujo atemporal y elegancia impecable. Cada detalle ha sido cuidadosamente refinado para resaltar su brillo natural.
            </p>

            {/* Engraving */}
            <div className="mb-8 pb-8 border-b border-gray-100">
              <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2">Personalización Gratuita</label>
              <input 
                type="text" 
                placeholder="Iniciales o fecha corta (Max 10 caracteres)"
                maxLength={10}
                value={engraving}
                onChange={e => setEngraving(e.target.value)}
                className="w-full border-0 border-b border-gray-200 py-3 text-sm focus:ring-0 focus:border-black bg-transparent outline-none transition-colors"
              />
            </div>

            <div className="space-y-4 mb-10">
              <button 
                onClick={() => addToCart(product, engraving)}
                className="w-full bg-black text-white font-serif text-sm md:text-base py-4 hover:bg-gray-800 transition-colors shadow-xl shadow-black/10"
              >
                Añadir al Carrito {engraving && "(Personalizado)"}
              </button>
              <div className="flex gap-4">
                <button 
                  onClick={() => setConciergeOpen(true)}
                  className="w-1/2 bg-transparent border border-black text-black font-serif text-xs md:text-sm py-4 hover:bg-[#FCFCFA] transition-colors"
                >
                  Agendar Cita Privada
                </button>
                <button 
                  onClick={() => toggleWish(product.id)}
                  className="w-1/2 bg-transparent border border-gray-200 text-black font-serif text-xs md:text-sm py-4 hover:border-black transition-colors"
                >
                  {liked ? "Guardado" : "Guardar en Selección"}
                </button>
              </div>
            </div>

            {/* Acordeones info */}
            <div className="border-t border-gray-100 divide-y divide-gray-100">
              <div className="py-4 flex gap-4 items-start">
                <Truck size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs uppercase tracking-widest font-medium mb-1">Envío Asegurado</h5>
                  <p className="text-xs text-gray-500 font-light">Entregas nacionales en 2-4 días hábiles vía mensajería de valores.</p>
                </div>
              </div>
              <div className="py-4 flex gap-4 items-start">
                <ShieldCheck size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs uppercase tracking-widest font-medium mb-1">Certificado de Autenticidad</h5>
                  <p className="text-xs text-gray-500 font-light">Se incluye certificado avalando quilataje y pureza de materiales.</p>
                </div>
              </div>
              <div className="py-4 flex gap-4 items-start">
                <RotateCcw size={18} className="text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <h5 className="text-xs uppercase tracking-widest font-medium mb-1">Devoluciones Flexibles</h5>
                  <p className="text-xs text-gray-500 font-light">Garantía de satisfacción con posibilidad de retorno en los primeros 14 días.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews */}
        <Reviews />

        {/* Productos Relacionados */}
        {relatedProducts.length > 0 && (
          <div className="pt-16 border-t border-gray-100">
            <h3 className="font-serif text-2xl mb-8 text-center">Completa tu Estilo</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map(rp => (
                <Link key={rp.id} href={`/producto/${rp.id}`} className="group block border border-transparent hover:border-gray-100 p-4 transition-all hover:shadow-sm">
                  <div className="relative aspect-square bg-[#FCFCFA] mb-4">
                    <Image src={rp.image} alt={rp.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
                  </div>
                  <h4 className="text-sm font-light">{rp.title}</h4>
                  <p className="text-sm font-medium mt-1">{formatCOP(rp.price)}</p>
                </Link>
              ))}
            </div>
          </div>
        )}

      </div>

      {/* Sticky Add To Cart */}
      <AnimatePresence>
        {showSticky && (
          <motion.div 
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            exit={{ y: 100 }}
            className="fixed bottom-[72px] md:bottom-0 left-0 w-full bg-white/90 backdrop-blur-md border-t border-gray-100 z-40 py-3 md:py-4 px-5 md:px-10"
          >
            <div className="max-w-[1400px] mx-auto flex justify-between items-center">
              <div className="flex items-center gap-4">
                <div className="relative w-10 h-10 md:w-12 md:h-12 bg-gray-50 hidden sm:block"><Image src={product.image} alt={product.title} fill className="object-cover" /></div>
                <div>
                  <h4 className="font-serif font-medium text-sm md:text-base truncate max-w-[150px] md:max-w-none">{product.title}</h4>
                  <p className="text-[10px] md:text-xs text-gray-500">{formatCOP(product.price)}</p>
                </div>
              </div>
              <button 
                onClick={() => addToCart(product, engraving)}
                className="bg-black text-white font-serif text-xs md:text-sm py-3 px-6 md:px-10 hover:bg-gray-800 transition-colors"
              >
                Añadir al Carrito
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
