import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/cart/CartDrawer";
import ContactContent from "./ContactContent";

export const metadata = {
  title: "Contact | WOOMAAN",
  description:
    "Contactez WOOMAAN pour vos commandes sur-mesure, questions ou rendez-vous en atelier. Abidjan, Côte d'Ivoire.",
};

export default function ContactPage() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px" }}>
        <ContactContent />
      </main>
      <Footer />
      <CartDrawer />
    </>
  );
}
