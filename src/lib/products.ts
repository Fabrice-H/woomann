import type { Product } from "@/stores/cart-store";

export const products: Product[] = [
  {
    id: "presidente",
    name: "Tailleur Présidente",
    category: "Tailleurs",
    price: 165000,
    image: "/images/orange-suit.jpg",
    gallery: [
      "/images/orange-suit.jpg",
      "/images/orange-laptop.jpg",
      "/images/navy-office.jpg",
    ],
    material: "Crêpe de laine · doublure satin",
    badge: "Signature",
    isBestSeller: true,
  },
  {
    id: "autorite",
    name: "Tailleur Autorité",
    category: "Tailleurs",
    price: 178000,
    image: "/images/navy-desk.jpg",
    gallery: [
      "/images/navy-desk.jpg",
      "/images/navy-office.jpg",
      "/images/navy-book.jpg",
    ],
    material: "Gabardine structurée",
    badge: "",
    isBestSeller: true,
  },
  {
    id: "terracotta",
    name: "Robe-Chemise Terracotta",
    category: "Robes",
    price: 98000,
    image: "/images/terracotta-full.jpg",
    gallery: [
      "/images/terracotta-full.jpg",
      "/images/terracotta-bust.jpg",
      "/images/terracotta-pose.jpg",
    ],
    material: "Sergé de coton · bandes contrastées",
    badge: "Best-seller",
    isBestSeller: true,
  },
  {
    id: "soleil",
    name: "Combinaison Soleil",
    category: "Ensembles",
    price: 105000,
    image: "/images/mustard.jpg",
    gallery: ["/images/mustard.jpg"],
    material: "Wax structuré · crêpe",
    badge: "",
    isBestSeller: true,
  },
  {
    id: "renaissance",
    name: "Ensemble Renaissance",
    category: "Ensembles",
    price: 120000,
    image: "/images/brown-ruffle.jpg",
    gallery: ["/images/brown-ruffle.jpg", "/images/brown-organza.jpg"],
    material: "Dentelle · organza de soie",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "heritage",
    name: "Ensemble Héritage",
    category: "Ensembles",
    price: 110000,
    image: "/images/white-kente.jpg",
    gallery: ["/images/white-kente.jpg"],
    material: "Satin · tissage kente",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "metal",
    name: "Top Métal Précieux",
    category: "Chemises",
    price: 68000,
    image: "/images/silver-top.jpg",
    gallery: ["/images/silver-top.jpg"],
    material: "Lamé texturé",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "ambre",
    name: "Boubou Ambré",
    category: "Robes",
    price: 135000,
    image: "/images/look-c.jpg",
    gallery: ["/images/look-c.jpg"],
    material: "Satin duchesse",
    badge: "Nouveau",
    isBestSeller: false,
  },
  {
    id: "champagne",
    name: "Ensemble Champagne",
    category: "Robes",
    price: 92000,
    image: "/images/look-e.jpg",
    gallery: ["/images/look-e.jpg"],
    material: "Organza · jacquard",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "organza",
    name: "Chemise Organza",
    category: "Chemises",
    price: 75000,
    image: "/images/brown-organza.jpg",
    gallery: ["/images/brown-organza.jpg"],
    material: "Jacquard · manches organza",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "aube",
    name: "Veste Aube",
    category: "Vestes",
    price: 88000,
    image: "/images/look-b.jpg",
    gallery: ["/images/look-b.jpg"],
    material: "Crêpe · manches ballon",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "grace",
    name: "Ensemble Grâce",
    category: "Ensembles",
    price: 118000,
    image: "/images/white-garden.jpg",
    gallery: ["/images/white-garden.jpg"],
    material: "Crêpe · broderie fil d'or",
    badge: "",
    isBestSeller: false,
  },
  {
    id: "eclat",
    name: "Robe Éclat",
    category: "Robes",
    price: 96000,
    image: "/images/look-a.jpg",
    gallery: ["/images/look-a.jpg"],
    material: "Satin · manches évasées",
    badge: "",
    isBestSeller: false,
  },
];

export const categories = [
  "Tout",
  "Tailleurs",
  "Vestes",
  "Robes",
  "Chemises",
  "Ensembles",
];

export const sizes = ["XS", "S", "M", "L", "XL"];

export const collections = [
  { label: "Tailleurs", number: "01", image: "/images/navy-desk.jpg" },
  { label: "Robes", number: "02", image: "/images/terracotta-full.jpg" },
  { label: "Ensembles", number: "03", image: "/images/brown-ruffle.jpg" },
  { label: "Chemises", number: "04", image: "/images/brown-organza.jpg" },
  { label: "Vestes", number: "05", image: "/images/look-b.jpg" },
  { label: "Sur-mesure", number: "06", image: "/images/white-garden.jpg" },
];

export const looks = [
  {
    image: "/images/terracotta-pose.jpg",
    tag: "Le geste",
    title: "Terracotta",
    description:
      "La couleur de la terre ivoirienne, portée comme une armure douce. Une robe-chemise qui épouse sans jamais contraindre.",
    productId: "terracotta",
  },
  {
    image: "/images/brown-organza.jpg",
    tag: "La matière",
    title: "Organza & Jacquard",
    description:
      "Le contraste des textures — la structure du jacquard, la respiration de l'organza. L'art de la couture au service du mouvement.",
    productId: "organza",
  },
  {
    image: "/images/white-garden.jpg",
    tag: "La cérémonie",
    title: "Fil d'Or",
    description:
      "Pour les grands jours. La broderie fil d'or dessine sur le crêpe immaculé une signature qui ne s'oublie pas.",
    productId: "grace",
  },
];

export const values = [
  {
    title: "Matières nobles",
    description:
      "Crêpes de laine, satins duchesse, dentelles et jacquards sélectionnés pour leur tenue et leur toucher.",
  },
  {
    title: "Façonné à la main",
    description:
      "Chaque pièce est coupée, montée et finie dans nos ateliers d'Abidjan par des mains expertes.",
  },
  {
    title: "Coupe sur-mesure",
    description:
      "Des patronages pensés pour la morphologie de la femme africaine, du XS au XL et au-delà.",
  },
  {
    title: "Livraison soignée",
    description:
      "Écrin WOOMAAN, livraison Abidjan sous 48h et expédition dans toute la sous-région.",
  },
];

export const univers = [
  { image: "/images/orange-laptop.jpg", caption: "Le bureau" },
  { image: "/images/navy-office.jpg", caption: "La direction" },
  { image: "/images/navy-book.jpg", caption: "La réflexion" },
  { image: "/images/navy-desk.jpg", caption: "La signature" },
];

export const testimonials = [
  {
    name: "Aïcha K.",
    role: "Directrice Générale · Abidjan",
    text: "« Le Tailleur Présidente a changé ma façon d'entrer dans une salle de réunion. On ne voit plus une femme, on voit une décision. »",
  },
  {
    name: "Mariam D.",
    role: "Entrepreneure · Cocody",
    text: "« Des finitions dignes des grandes maisons, mais une âme profondément ivoirienne. WOOMAAN, c'est ma garde-robe de dirigeante. »",
  },
  {
    name: "Fatou B.",
    role: "Avocate · Plateau",
    text: "« La coupe épouse sans jamais serrer. Je me sens puissante et à l'aise toute la journée. Un travail d'exception. »",
  },
];

export function formatPrice(price: number): string {
  return price.toLocaleString("fr-FR").replace(/\u202f/g, "\u00a0") + " FCFA";
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  if (category === "Tout") return products;
  return products.filter((p) => p.category === category);
}

export function getBestSellers(): Product[] {
  return products.filter((p) => p.isBestSeller);
}

export function getSimilarProducts(
  productId: string,
  category: string,
  limit = 3
): Product[] {
  return products
    .filter((p) => p.category === category && p.id !== productId)
    .slice(0, limit);
}
