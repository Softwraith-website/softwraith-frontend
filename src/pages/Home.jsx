import Hero from "../components/hero/Hero";
import WhoItsFor from "../components/sections/WhoItsFor";
import Services from "../components/sections/Services";
import HowItWorks from "../components/sections/HowItWorks";
import Training from "../components/sections/Training";
import WhySoftwraith from "../components/sections/WhySoftwraith";
import CTA from "../components/sections/CTA";

const Home = () => {
  return (
    <>
      <Hero />
      <WhoItsFor />
      <Services />
      <HowItWorks />
      <Training />
      <WhySoftwraith />
      <section data-zone-id="6b285a0c-ddd8-4bdf-9bd9-dfd6e83a9d63"></section>
      <CTA />
    </>
  );
};

export default Home;
