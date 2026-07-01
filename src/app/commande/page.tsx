import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import CheckoutContent from "./CheckoutContent";

export const metadata = {
  title: "Passer commande | WOOMAAN",
  description:
    "Finalisez votre commande WOOMAAN. Paiement sécurisé via WhatsApp.",
};

export default function CheckoutPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px" }}>
        <CheckoutContent />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
