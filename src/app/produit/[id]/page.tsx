import { notFound } from "next/navigation";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import ProductDetailContent from "./ProductDetailContent";
import { products, getProductById } from "@/lib/products";

export function generateStaticParams() {
  return products.map((product) => ({
    id: product.id,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);
  if (!product) {
    return { title: "Produit introuvable | WOOMAAN" };
  }
  return {
    title: `${product.name} | WOOMAAN`,
    description: `${product.name} - ${product.material}. ${product.category} WOOMAAN façonné à Abidjan.`,
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px" }}>
        <ProductDetailContent product={product} />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
