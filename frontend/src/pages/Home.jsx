import Header from '../components/Header';
import Footer from '../components/Footer';
import HeroSection from '../components/HeroSection';
import KeyHighlights from '../components/KeyHighlights';
import ImageCarousel from '../components/ImageCarousel';
import FeaturedRooms from '../components/FeaturedRooms';
import FacilitiesSnapshot from '../components/FacilitiesSnapshot';
import FoodPreview from '../components/FoodPreview';
import TestimonialsPreview from '../components/TestimonialsPreview';
import SafetyTrust from '../components/SafetyTrust';
import MapCTA from '../components/MapCTA';
import StickyCTA from '../components/StickyCTA';

const Home = () => {
  return (
    <div className="min-h-screen bg-[#FFFBFE] font-['Roboto',sans-serif]">
      <Header />
      <main>
        <HeroSection />
        <KeyHighlights />
        <ImageCarousel />
        <FeaturedRooms />
        <FacilitiesSnapshot />
        <FoodPreview />
        <TestimonialsPreview />
        <SafetyTrust />
        <MapCTA />
      </main>
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Home;