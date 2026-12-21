import About from "@/components/About";
import Contact from "@/components/Contact";
import FeaturedWork from "@/components/FeaturedWork";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import LabGrid from "@/components/LabGrid";
import Nav from "@/components/Nav";
import StackSection from "@/components/StackSection";

export default function Home() {
  return (
    <>
      <Nav />
      <main id="main" className="flex-1">
        <Hero />
        <FeaturedWork />
        <LabGrid />
        <StackSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
