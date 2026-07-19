import FeaturedEvents from "../components/FeaturedEvents";
import Hero from "../components/Hero";
import WhyVolunteerHub from "./../components/WhyVolunteerHub";
import ImpactStats from "./../components/ImpactStats";
import CTA from "./../components/CTA";
import Footer from "./../components/Footer";

function Home() {
  return (
    <>
      <Hero />
      <FeaturedEvents />
      <WhyVolunteerHub />
      <ImpactStats />
      <CTA />
      <Footer />
    </>
  );
}

export default Home;
