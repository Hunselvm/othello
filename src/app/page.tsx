import Image from "next/image";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Features from "@/components/Features";
import Products from "@/components/Products";
import Story from "@/components/Story";
import ScrollScript from "@/components/ScrollScript";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <Features />
      <Products />
      <Story />
      <Footer />
      <ScrollScript />
    </>
  );
}
