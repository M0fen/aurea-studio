"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import ProductCard from "@/app/components/ProductCard";
import { FEATURED_PRODUCTS, PROCESS_STEPS, COLLECTIONS } from "@/app/lib/data";

export default function HomePage() {
  return (
    <>
      {/* ── HERO ─────────────────────────────────────────────── */}
      <section className="relative w-full h-[95vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <Image src="https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=2500&q=80" alt="Hero" fill className="object-cover" priority />
        </div>
        <div className="relative z-10 text-center px-6 max-w-3xl mx-auto bg-white/30 backdrop-blur-lg p-12 md:p-20 border border-white/40">
          <span className="text-black tracking-[0.4em] text-[10px] md:text-xs uppercase font-medium mb-6 block">Quiet Luxury</span>
          <h2 className="text-black text-4xl md:text-6xl lg:text-7xl font-serif tracking-tight leading-snug mb-10">
            Joyas forjadas<br />para la eternidad.
          </h2>
          <Link href="/colecciones/alta-joyeria" className="inline-block bg-black text-white hover:bg-gray-800 transition-colors px-10 py-4 text-[11px] font-medium tracking-[0.2em] uppercase">
            Explorar
          </Link>
        </div>
      </section>

      {/* ── ÚLTIMAS CREACIONES ────────────────────────────────── */}
      <section className="py-28 md:py-36 px-5 md:px-10 max-w-[1400px] mx-auto">
        <div className="flex flex-col items-center mb-20">
          <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-4">Exclusividad Artesanal</span>
          <h3 className="font-serif text-3xl md:text-5xl text-center mb-6">Últimas Creaciones</h3>
          <div className="w-px h-14 bg-gray-200" />
        </div>
        <div className="flex overflow-x-auto sm:grid sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 snap-x snap-mandatory pb-8 -mx-5 px-5 sm:mx-0 sm:px-0 scrollbar-hide">
          {FEATURED_PRODUCTS.map(p => (
            <div key={p.id} className="min-w-[85%] sm:min-w-0 snap-center">
              <ProductCard product={p} />
            </div>
          ))}
        </div>
        <div className="mt-16 flex justify-center">
          <Link href="/colecciones/alta-joyeria" className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] pb-1 border-b border-black/20 hover:border-black transition-colors">
            Ver Toda La Colección <ArrowRight size={13} strokeWidth={1.2} />
          </Link>
        </div>
      </section>

      {/* ── COLECCIONES PREVIEW ───────────────────────────────── */}
      <section className="bg-[#FCFCFA] py-28 md:py-36 px-5 md:px-10">
        <div className="max-w-[1400px] mx-auto grid grid-cols-1 md:grid-cols-3 gap-6">
          {COLLECTIONS.map(c => (
            <Link key={c.slug} href={`/colecciones/${c.slug}`} className="group relative aspect-[3/4] overflow-hidden">
              <Image src={c.hero} alt={c.title} fill className="object-cover transition-transform duration-1000 group-hover:scale-105" />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-8">
                <span className="text-white text-[10px] tracking-[0.3em] uppercase block mb-2">{c.subtitle}</span>
                <h4 className="text-white font-serif text-2xl md:text-3xl">{c.title}</h4>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ── EL PROCESO (Zig-Zag Editorial) ────────────────────── */}
      <section className="py-28 md:py-36 px-5 md:px-10">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col items-center mb-20">
            <span className="text-[10px] tracking-[0.3em] uppercase text-gray-400 mb-4">Storytelling</span>
            <h3 className="font-serif text-3xl md:text-5xl text-center">Conoce el Proceso</h3>
          </div>
          {PROCESS_STEPS.map((step, i) => {
            const reverse = i % 2 !== 0;
            return (
              <div key={step.title} className={`flex flex-col ${reverse ? "md:flex-row-reverse" : "md:flex-row"} gap-0 mb-0 border-t border-gray-100 first:border-t-0`}>
                <div className="w-full md:w-1/2 relative aspect-[4/3] md:aspect-auto md:min-h-[500px] overflow-hidden">
                  <Image src={step.img} alt={step.title} fill className="object-cover" />
                </div>
                <div className="w-full md:w-1/2 flex flex-col justify-center px-8 py-16 md:px-16 lg:px-24">
                  <span className="text-gray-300 font-serif text-5xl italic mb-6">0{i + 1}</span>
                  <h4 className="font-serif text-2xl md:text-3xl mb-4">{step.title}</h4>
                  <p className="text-sm md:text-base text-gray-500 font-light leading-relaxed max-w-md">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </>
  );
}
