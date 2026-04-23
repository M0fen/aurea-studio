"use client";

import { use } from "react";
import Image from "next/image";
import { COLLECTIONS } from "@/app/lib/data";
import ProductCard from "@/app/components/ProductCard";

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const collection = COLLECTIONS.find(c => c.slug === slug);

  if (!collection) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] pt-24">
        <p className="font-serif text-2xl text-gray-400">Colección no encontrada.</p>
      </div>
    );
  }

  return (
    <>
      {/* Hero Banner */}
      <section className="relative w-full h-[50vh] md:h-[60vh] flex items-end overflow-hidden">
        <div className="absolute inset-0">
          <Image src={collection.hero} alt={collection.title} fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
        </div>
        <div className="relative z-10 w-full max-w-[1400px] mx-auto px-5 md:px-10 pb-12 md:pb-16">
          <span className="text-white/70 text-[10px] tracking-[0.3em] uppercase block mb-3">{collection.subtitle}</span>
          <h2 className="text-white font-serif text-4xl md:text-6xl mb-4">{collection.title}</h2>
          <p className="text-white/70 text-sm md:text-base font-light max-w-xl leading-relaxed">{collection.description}</p>
        </div>
      </section>

      {/* Filter Bar */}
      <div className="border-b border-gray-100 bg-white sticky top-16 z-30">
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-4 flex flex-wrap gap-4 items-center">
          <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 mr-4">{collection.products.length} piezas</span>
          {["Material", "Precio", "Ordenar"].map(f => (
            <select key={f} className="text-xs uppercase tracking-widest border-0 border-b border-gray-200 bg-transparent py-1 pr-6 focus:ring-0 focus:border-black cursor-pointer text-gray-600">
              <option>{f}</option>
            </select>
          ))}
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-16 md:py-24 px-5 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {collection.products.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </>
  );
}
