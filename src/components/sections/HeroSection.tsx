import BackgroundLayers from '../animations/BackgroundLayers';
import { useTextAnimation } from '../../hooks/useTextAnimation';
import Navbar from '../Nav-bar';

interface HeroSectionProps {
  className?: string;
}

const HeroSection: React.FC<HeroSectionProps> = ({ className = '' }) => {
  const headingRef = useTextAnimation<HTMLHeadingElement>({
    initialBlur: '0.15em',
    initialXOffset: 0,
    staggerDelay: 0.05,
    blurBaseDuration: 1,
    blurDurationMultiplier: 0.05,
    positionBaseDuration: 0.08,
    positionDurationMultiplier: 0.9,
    blurEase: 'power2.inOut',
    positionEase: 'power2.out'
  });

  return (
    <section className={`relative min-h-[280vh] z-10 ${className}`}>
      <BackgroundLayers />

      <div className="relative z-10">
        <Navbar />
        <h1
          ref={headingRef}
          className="heading uppercase text-center text-9xl max-2xl:text-8xl mt-20 mx-auto font-medium font-display select-none text-white overflow-hidden"
          style={{
            transformOrigin: '50% 50%',
            paddingTop: '0.5em'
          }}
          aria-label="creating corals from clouds"
        >
          creating <br /> corals from <br /> clouds
        </h1>
      </div>
    </section>
  );
};

export default HeroSection;
