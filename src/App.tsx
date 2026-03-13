import Navbar from './components/Navbar';
import OfferBanner from './components/OfferBanner';
import Hero from './components/Hero';
import FeaturedModels from './components/FeaturedModels';
import AICarRecommender from './components/AICarRecommender';
import TrustBar from './components/TrustBar';
import EVSection from './components/EVSection';
import Testimonials from './components/Testimonials';
import DealerFinder from './components/DealerFinder';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      <OfferBanner />
      <Navbar />
      <main>
        <Hero />
        <FeaturedModels />
        <TrustBar />
        <EVSection />
        <Testimonials />
        <DealerFinder />
      </main>
      <Footer />
      <AICarRecommender />
    </div>
  );
}
