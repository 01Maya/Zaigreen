import About from "@/components/About";
import Blog from "@/components/Blog";
import Cta from "@/components/Cta";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Portfolio from "@/components/Portfolio";
import Services from "@/components/Services";
import Story from "@/components/Story";
import Team from "@/components/Team";
import Testimonials from "@/components/Testimonials";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Story />
        <Portfolio />
        <Team />
        <Testimonials />
        <Cta />
        <Blog />
      </main>
      <Footer />
    </>
  );
}
