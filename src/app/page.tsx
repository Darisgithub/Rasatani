import About from "@/components/About";
import Branches from "@/components/Branches";
import Footer from "@/components/Footer";
import Gallery from "@/components/Gallery";
import Hero from "@/components/Hero";
import Inquiry from "@/components/Inquiry";
import Marquee from "@/components/Marquee";
import Navbar from "@/components/Navbar";
import Process from "@/components/Process";
import Products from "@/components/Products";
import Services from "@/components/Services";
import Testimonials from "@/components/Testimonials";
import WhatsAppFab from "@/components/WhatsAppFab";
import { getBranches, getCatalog, getGallery } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function Home() {
  const [{ categories, products }, branches, gallery] = await Promise.all([
    getCatalog(),
    getBranches(),
    getGallery(),
  ]);

  return (
    <main id="top" className="overflow-x-clip">
      <Navbar />
      <Hero />
      <Marquee />
      <About />
      <Services />
      <Products categories={categories} products={products} />
      <Process />
      <Branches branches={branches} />
      <Gallery items={gallery} />
      <Testimonials />
      <Inquiry />
      <Footer />
      <WhatsAppFab />
    </main>
  );
}
