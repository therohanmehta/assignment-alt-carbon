import InfoPopovers from './components/InfoPopovers';
import MarineLife from './components/animations/MarineLife';
import CoralClusters from './components/animations/CoralClusters';
import StaticFish from './components/animations/StaticFish';
import HeroSection from './components/sections/HeroSection';
import ContentSection from './components/sections/ContentSection';

function App() {
  return (
    <main className="relative overflow-hidden">
      <HeroSection />
      <InfoPopovers />
      <StaticFish />

      <MarineLife />

      <CoralClusters />


      <ContentSection />
    </main>
  );
}

export default App;
