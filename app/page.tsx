import Navbar from "@/components/layout/Navbar";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import Collections from "@/components/sections/Collections";
import ScrollRow from "@/components/sections/ScrollRow";
import Showcase from "@/components/sections/Showcase";
import Products from "@/components/sections/Products";
import PromoBanner from "@/components/sections/PromoBanner";
import Testimonials from "@/components/sections/Testimonials";
import Newsletter from "@/components/sections/Newsletter";
import Footer from "@/components/layout/Footer";
import Cursor from "@/components/ui/Cursor";
import ProgressBar from "@/components/ui/ProgressBar";
import BackToTop from "@/components/ui/BackToTop";

export default function Home() {
  return (
    <>
      <Cursor />
      <ProgressBar />
      <BackToTop />
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Collections />
        <ScrollRow />
        <Showcase />
        <Products />
        <PromoBanner />
        <Testimonials />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
