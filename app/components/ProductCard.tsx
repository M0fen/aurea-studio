"use client";

import Image from "next/image";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/app/components/StoreProvider";
import { formatCOP, type Product } from "@/app/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const { toggleWish, isWished, addToCart } = useStore();
  const liked = isWished(product.id);

  return (
    <div className="group flex flex-col bg-white transition-all duration-500 hover:scale-[1.03] hover:shadow-lg border border-transparent hover:border-gray-100 p-5">
      <Link href={`/producto/${product.id}`} className="relative aspect-square bg-[#FCFCFA] mb-5 overflow-hidden block">
        <Image src={product.image} alt={product.title} fill className="object-cover transition-transform duration-700 group-hover:scale-105" />
        <button
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); toggleWish(product.id); }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all duration-300 z-10 ${liked ? "bg-black text-white" : "bg-white/60 text-black/50 hover:bg-white hover:text-black"}`}
        >
          <Heart size={16} fill={liked ? "currentColor" : "none"} strokeWidth={1.5} />
        </button>
      </Link>
      <Link href={`/producto/${product.id}`} className="block">
        <h4 className="text-sm md:text-base font-light tracking-wide group-hover:underline decoration-1 underline-offset-4">{product.title}</h4>
      </Link>
      <p className="text-[10px] text-gray-400 uppercase tracking-[0.15em] mt-1.5">{product.material}</p>
      <p className="text-sm md:text-base font-medium pt-3">{formatCOP(product.price)}</p>
      <button
        onClick={() => addToCart(product)}
        className="mt-auto pt-5 w-full bg-black text-white font-serif text-sm py-3 hover:bg-gray-800 transition-colors duration-300"
      >
        Añadir al Carrito
      </button>
    </div>
  );
}
