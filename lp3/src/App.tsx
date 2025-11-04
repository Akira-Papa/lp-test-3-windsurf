import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/sections/Hero';
import { Features } from './components/sections/Features';
import { Benefits } from './components/sections/Benefits';
import { Members } from './components/sections/Members';
import { HowToJoin } from './components/sections/HowToJoin';
import { FAQ } from './components/sections/FAQ';
import { CTA } from './components/sections/CTA';

function App() {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <Features />
        <Benefits />
        <Members />
        <HowToJoin />
        <FAQ />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
