import { MotionConfig } from "framer-motion";
import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Plans } from "./components/Plans";
import { Services } from "./components/Services";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div className="bg-fx" aria-hidden="true" />
      <Header />
      <main id="conteudo">
        <Hero />
        <Services />
        <About />
        <Plans />
        <Contact />
      </main>
      <Footer />
      <WhatsAppButton />
    </MotionConfig>
  );
}
