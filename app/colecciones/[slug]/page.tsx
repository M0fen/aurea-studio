"use client";

import { use, useState, useMemo } from "react";
import Image from "next/image";
import { Search } from "lucide-react";
import { COLLECTIONS } from "@/app/lib/data";
import ProductCard from "@/app/components/ProductCard";

export default function CollectionPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const collection = COLLECTIONS.find(c => c.slug === slug);

  const [materialFilter, setMaterialFilter] = useState("Todos");
  const [sortOrder, setSortOrder] = useState("Recomendado");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredProducts = useMemo(() => {
    if (!collection) return [];
    let result = [...collection.products];

    if (materialFilter !== "Todos") {
      result = result.filter(p => p.material.toLowerCase().includes(materialFilter.toLowerCase()));
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      result = result.filter(p => p.title.toLowerCase().includes(q) || p.material.toLowerCase().includes(q));
    }

    if (sortOrder === "Precio: Menor a Mayor") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortOrder === "Precio: Mayor a Menor") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [collection, materialFilter, sortOrder, searchQuery]);

  if (!collection) {
    return (
      <div className="flex items-center justify-center min-h-[60vh] pt-24">
        <p className="font-serif text-2xl text-gray-400">Colección no encontrada.</p>
      </div>
    );
  }

  // Get unique materials for the filter
  const uniqueMaterials = Array.from(new Set(collection.products.map(p => {
    // Extract base material (e.g. "Oro Sólido 18K" -> "Oro")
    if (p.material.includes("Oro")) return "Oro";
    if (p.material.includes("Platino")) return "Platino";
    return p.material;
  })));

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
        <div className="max-w-[1400px] mx-auto px-5 md:px-10 py-4 flex flex-col md:flex-row gap-4 justify-between items-start md:items-center">
          <div className="flex flex-wrap gap-4 items-center">
            <span className="text-[10px] tracking-[0.2em] uppercase text-gray-400 mr-4">{filteredProducts.length} piezas</span>
            
            <select 
              value={materialFilter} 
              onChange={e => setMaterialFilter(e.target.value)}
              className="text-xs uppercase tracking-widest border-0 border-b border-gray-200 bg-transparent py-1 pr-6 focus:ring-0 focus:border-black cursor-pointer text-gray-600"
            >
              <option value="Todos">Material</option>
              {uniqueMaterials.map(m => <option key={m} value={m}>{m}</option>)}
            </select>

            <select 
              value={sortOrder} 
              onChange={e => setSortOrder(e.target.value)}
              className="text-xs uppercase tracking-widest border-0 border-b border-gray-200 bg-transparent py-1 pr-6 focus:ring-0 focus:border-black cursor-pointer text-gray-600"
            >
              <option value="Recomendado">Ordenar</option>
              <option value="Precio: Menor a Mayor">Precio: Menor a Mayor</option>
              <option value="Precio: Mayor a Menor">Precio: Mayor a Menor</option>
            </select>
          </div>
          
          <div className="relative w-full md:w-auto">
            <input 
              type="text" 
              placeholder="Buscar en colección..." 
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
              className="w-full md:w-64 border-0 border-b border-gray-200 bg-transparent py-1.5 pl-8 text-xs focus:ring-0 focus:border-black outline-none"
            />
            <Search size={14} className="absolute left-0 top-1/2 -translate-y-1/2 text-gray-400" />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <section className="py-16 md:py-24 px-5 md:px-10">
        {filteredProducts.length > 0 ? (
          <div className="max-w-[1400px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredProducts.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <p className="text-gray-400 font-serif text-xl mb-4">No se encontraron piezas con esos filtros.</p>
            <button 
              onClick={() => { setMaterialFilter("Todos"); setSearchQuery(""); }} 
              className="text-xs uppercase tracking-widest border-b border-black pb-1 hover:text-gray-500 transition-colors"
            >
              Limpiar Filtros
            </button>
          </div>
        )}
      </section>
    </>
  );
}
