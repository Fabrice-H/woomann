import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import CartContent from "./CartContent";

export const metadata = {
  title: "Panier | WOOMAAN",
  description: "Votre panier WOOMAAN. Prêt-à-porter féminin d'exception.",
};

export default function CartPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px" }}>
        <CartContent />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
