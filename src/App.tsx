
import Image from './assets/Rightimage.png';
import Navbar from './Navbar.tsx';
import Hero from './Hero.tsx';
import About from './About.tsx';
import Features from './Features.tsx';
import Whydronex from './Whydronex.tsx';
import Solutions1 from './solutions1.tsx';
import Solutions2 from './solutions2.tsx';
import Footer from './Footer.tsx';
import Screen from './components/ScreenSizeIndicator.tsx';

function App() {
  return (
    <>
      <Navbar />
      <section id="hero">
        <Hero />
      </section>

      <section id="features">
        <About />
      </section>

      <section id="tools">
        <Features />
      </section>

      <section id="why">
        <Whydronex />
      </section>

      <div className="absolute right-0 w-[250px] md:w-[300px] lg:w-[427px] h-auto pointer-events-none opacity-36 md:-top-200 md:mt-850">
        <img
          src={Image}
          alt="Right Decoration"
          className="w-full h-full object-contain"
        />
      </div>

      <section id="solutions1">
        <Solutions1 />
      </section>

      <section id="solutions2">
        <Solutions2 />
      </section>

      <Screen />
      <Footer />
    </>
  );
}

export default App;
