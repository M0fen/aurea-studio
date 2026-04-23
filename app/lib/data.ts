/* ─── Aurea Studio — Shared Data & Types ─────────────────────── */

export type Product = {
  id: number;
  title: string;
  material: string;
  price: number;
  image: string;
};

export type CartItem = Product & { qty: number };

export type Collection = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  hero: string;
  products: Product[];
};

export const COLLECTIONS: Collection[] = [
  {
    slug: "alta-joyeria",
    title: "Alta Joyería",
    subtitle: "Herencia y Oro",
    description: "Piezas atemporales forjadas en oro sólido 18K. Cada anillo, cadena y argolla es el resultado de siglos de tradición orfebre.",
    hero: "https://images.unsplash.com/photo-1596944924616-7b38e7cfac36?auto=format&fit=crop&w=2000&q=80",
    products: [
      { id: 1, title: "Anillo Eternité", material: "Oro Sólido 18K", price: 3500000, image: "https://images.unsplash.com/photo-1605100804763-247f67b2548e?auto=format&fit=crop&w=800&q=80" },
      { id: 2, title: "Cadena Tejido Cartier", material: "Oro Sólido 18K", price: 5800000, image: "https://images.unsplash.com/photo-1599643478514-41399881fa8b?auto=format&fit=crop&w=800&q=80" },
      { id: 3, title: "Anillo Sello Heráldico", material: "Oro Sólido 18K", price: 2900000, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80" },
      { id: 4, title: "Argollas Clásicas 4mm", material: "Oro Sólido 18K", price: 1850000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80" },
      { id: 5, title: "Dije Corazón Pavé", material: "Oro 18K & Zirconias", price: 1200000, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80" },
      { id: 6, title: "Cadena Cubana 5mm", material: "Oro Sólido 18K", price: 7400000, image: "https://images.unsplash.com/photo-1602751584552-8ba73aad10e1?auto=format&fit=crop&w=800&q=80" },
    ],
  },
  {
    slug: "inversion",
    title: "Inversión 24K",
    subtitle: "Activos Tangibles",
    description: "Lingotes y monedas acuñadas bajo estándares internacionales. Oro puro como refugio de valor y herencia patrimonial.",
    hero: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=2000&q=80",
    products: [
      { id: 10, title: "Lingote Suisse 10g", material: "Oro 24K (999.9)", price: 7200000, image: "https://images.unsplash.com/photo-1610375461246-83df859d849d?auto=format&fit=crop&w=800&q=80" },
      { id: 11, title: "Moneda Águila 1oz", material: "Oro Puro 24K", price: 12500000, image: "https://images.unsplash.com/photo-1620288899808-1643c7b39674?auto=format&fit=crop&w=800&q=80" },
      { id: 12, title: "Lingote 5g Certificado", material: "Oro 24K (999.9)", price: 3800000, image: "https://plus.unsplash.com/premium_photo-1681276170683-706111cf496e?auto=format&fit=crop&w=800&q=80" },
    ],
  },
  {
    slug: "el-taller",
    title: "Línea Signature",
    subtitle: "Joyas de Autor",
    description: "Piezas únicas de edición limitada, diseñadas y forjadas a mano por nuestro maestro joyero. Arte que se lleva puesto.",
    hero: "https://images.unsplash.com/photo-1515562141589-67f0d569b6c9?auto=format&fit=crop&w=2000&q=80",
    products: [
      { id: 20, title: "Gargantilla Diamantes", material: "Platino & Brillantes", price: 18500000, image: "https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=800&q=80" },
      { id: 21, title: "Brazalete Forjado", material: "Oro Sólido 18K", price: 6200000, image: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?auto=format&fit=crop&w=800&q=80" },
      { id: 22, title: "Pendientes Esmeralda", material: "Oro 18K & Esmeraldas", price: 4900000, image: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=800&q=80" },
    ],
  },
];

export const FEATURED_PRODUCTS = COLLECTIONS[0].products.slice(0, 4);

export const PROCESS_STEPS = [
  { title: "La Fundición", desc: "A más de 1.064°C, el oro se purifica en un crisol de grafito hasta alcanzar su estado líquido más noble. Solo entonces comienza la transformación.", img: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?auto=format&fit=crop&w=1200&q=80" },
  { title: "El Forjado", desc: "El yunque y el martillo se convierten en extensiones del artesano. Cada golpe es calculado, cada curva es intencional. La pieza cobra vida.", img: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=1200&q=80" },
  { title: "Engaste de Precisión", desc: "Con pinzas de relojero y una lupa binocular, cada gema encuentra su lecho perfecto. Un milímetro define la diferencia entre lo bueno y lo magistral.", img: "https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1200&q=80" },
  { title: "El Pulido Final", desc: "Ruedas de algodón y pastas diamantadas revelan el brillo definitivo. Un baño de rodio sella la pieza con el resplandor que la definirá por décadas.", img: "https://images.unsplash.com/photo-1515562141589-67f0d569b6c9?auto=format&fit=crop&w=1200&q=80" },
];

export const formatCOP = (n: number) => `$ ${n.toLocaleString("es-CO")} COP`;
