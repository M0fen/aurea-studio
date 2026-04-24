import { Star } from "lucide-react";

const REVIEWS = [
  { id: 1, name: "María C.", date: "Hace 2 semanas", rating: 5, text: "La pieza es aún más hermosa en persona. El empaque, la atención al detalle y el certificado de autenticidad confirman el lujo de la marca." },
  { id: 2, name: "Andrés G.", date: "Hace 1 mes", rating: 5, text: "Compré el anillo para un compromiso. El maestro joyero entendió exactamente lo que buscaba y el resultado final superó mis expectativas. 100% recomendado." },
  { id: 3, name: "Laura T.", date: "Hace 2 meses", rating: 4, text: "Excelente calidad de oro. El envío tardó un día más de lo esperado por la transportadora, pero valió la pena la espera." }
];

export default function Reviews() {
  const avgRating = 4.8;
  const totalReviews = 24;

  return (
    <div className="py-16 md:py-24 border-t border-gray-100">
      <div className="flex flex-col md:flex-row gap-12 items-start">
        {/* Summary */}
        <div className="w-full md:w-1/3">
          <h3 className="font-serif text-3xl mb-4">Reseñas de Clientes</h3>
          <div className="flex items-center gap-4 mb-4">
            <span className="font-serif text-5xl">{avgRating}</span>
            <div>
              <div className="flex text-yellow-500 mb-1">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={16} fill={s <= Math.round(avgRating) ? "currentColor" : "none"} strokeWidth={1.5} className={s > Math.round(avgRating) ? "text-gray-300" : ""} />
                ))}
              </div>
              <span className="text-xs text-gray-400">Basado en {totalReviews} reseñas</span>
            </div>
          </div>
          <button className="text-xs uppercase tracking-widest border border-black py-3 px-6 hover:bg-black hover:text-white transition-colors w-full mt-4">Escribir una Reseña</button>
        </div>

        {/* Review List */}
        <div className="w-full md:w-2/3 flex flex-col gap-8">
          {REVIEWS.map(r => (
            <div key={r.id} className="border-b border-gray-100 pb-8 last:border-0 last:pb-0">
              <div className="flex items-center gap-1 text-yellow-500 mb-3">
                {[1, 2, 3, 4, 5].map(s => (
                  <Star key={s} size={12} fill={s <= r.rating ? "currentColor" : "none"} strokeWidth={1} className={s > r.rating ? "text-gray-300" : ""} />
                ))}
              </div>
              <p className="text-sm text-gray-600 font-light leading-relaxed mb-4">"{r.text}"</p>
              <div className="flex items-center gap-3 text-xs text-gray-400">
                <span className="font-medium text-gray-800">{r.name}</span>
                <span>•</span>
                <span>{r.date}</span>
                <span>•</span>
                <span className="text-green-600">Compra Verificada</span>
              </div>
            </div>
          ))}
          <button className="text-xs uppercase tracking-widest text-gray-400 underline underline-offset-4 hover:text-black self-start mt-4">Cargar más reseñas</button>
        </div>
      </div>
    </div>
  );
}
