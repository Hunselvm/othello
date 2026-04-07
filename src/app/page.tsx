import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Products from "@/components/Products";
import ScrollScript from "@/components/ScrollScript";
import Story from "@/components/Story";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Products />
      {/* Gradient transition between white products and dark story */}
      <div className="h-32 bg-gradient-to-b from-white to-[#0a0a0a]" />
      <Story />
      <Footer />
      <ScrollScript />
    </>
  );
}
