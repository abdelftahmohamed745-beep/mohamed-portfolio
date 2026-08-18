import Header from '@/components/Header';
import Hero from '@/components/Hero';
import About from '@/components/About';
import Projects from '@/components/Projects';
import Engineering from '@/components/Engineering';
import Approach from '@/components/Approach';
import Philosophy from '@/components/Philosophy';
import Toolbox from '@/components/Toolbox';
import Contact from '@/components/Contact';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Projects />
        <Engineering />
        <Approach />
        <Philosophy />
        <Toolbox />
        <Contact />
      </main>
      <Footer />
    </>
  );
}