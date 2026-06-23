import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Portfolio from "@/components/sections/Portfolio";
import News from "@/components/sections/News";
import Catalogue from "@/components/sections/Catalogue";
import Contact from "@/components/sections/Contact";
import Footer from "@/components/sections/Footer";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Portfolio />
      <News />
      <Catalogue />
      <Contact />
      <Footer />
    </main>
  );
}
