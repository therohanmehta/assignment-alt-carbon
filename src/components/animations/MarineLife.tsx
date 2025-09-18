import SpriteAnimation from '../SpriteAnimation';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { useViewportAnimation } from '../../hooks/useViewportAnimation';

interface MarineLifeProps {
  className?: string;
}

const MarineLife: React.FC<MarineLifeProps> = ({ className = '' }) => {
  const turtleRef = useScrollAnimation<HTMLImageElement>({
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,
    fromAnimation: { x: -200, y: 200 },
    animation: { x: 500, y: -400 },
    swimming: false,
    swimmingIntensity: 0
  });

  const stingrayRef = useScrollAnimation<HTMLImageElement>({
    start: 'top bottom',
    end: 'bottom top',
    scrub: 1,
    fromAnimation: { x: 200, y: 200, rotation: 10, scale: 0.9, zIndex: -1 },
    animation: { x: 50, y: 0, rotation: -5, scale: 2, zIndex: 999 },
    swimming: false,
    swimmingIntensity: 15
  });

  const singleFish1Ref = useViewportAnimation<HTMLImageElement>({
    start: 'top 80%',
    direction: 'diagonal-right',
    distance: 600,
    duration: 10,
    delay: 1,
    swimming: true,
    swimmingIntensity: 12
  });

  const singleFish2Ref = useViewportAnimation<HTMLImageElement>({
    start: 'top 85%',
    direction: 'diagonal-right',
    distance: 350,
    duration: 2.5,
    delay: 1,
    swimming: true,
    swimmingIntensity: 15
  });

  const tinySchoolRef = useViewportAnimation<HTMLImageElement>({
    start: 'top 75%',
    direction: 'diagonal-left',
    distance: 500,
    duration: 16,
    delay: 1,
    swimming: true,
    swimmingIntensity: 18
  });

  return (
    <div className={`marine-life-container ${className}`}>
      <SpriteAnimation
        spriteUrl="/assets/sprites/Whale-Shark.png"
        frameCount={12}
        framesPerRow={12}
        frameWidth={800}
        frameHeight={800}
        animationSpeed={100}
        loop={true}
        autoPlay={true}
        className="absolute right-[10%] top-[34vh] z-[79] scale-50"
      />
      
      <SpriteAnimation
        ref={turtleRef}
        spriteUrl="/assets/sprites/Turtle_00000.png"
        frameCount={12}
        framesPerRow={12}
        frameWidth={688}
        frameHeight={688}
        animationSpeed={100}
        loop={true}
        autoPlay={true}
        className="absolute left-40 top-[100vh] z-[79]"
      />
      
      <SpriteAnimation
        ref={stingrayRef}
        spriteUrl="/assets/sprites/Stingray_00000.png"
        frameCount={12}
        framesPerRow={12}
        frameWidth={200}
        frameHeight={200}
        animationSpeed={200}
        loop={true}
        autoPlay={true}
        className="absolute right-[40%] top-[120vh] scale-[1.2]"
      />

      <img
        ref={singleFish1Ref}
        src="/assets/sprites/striped-single-fish.png"
        alt="single striped fish"
        className="absolute right-[25%] top-[150vh] z-[99]"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
      />
      
      <img
        ref={singleFish2Ref}
        src="/assets/sprites/striped-single-fish.png"
        alt="single striped fish"
        className="absolute right-[33%] top-[185vh] z-[99]"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
      />
      
      <img
        ref={tinySchoolRef}
        src="/assets/sprites/tiny-school-of-fish.png"
        alt="tiny school of fish"
        className="absolute left-[20%] top-[185vh] z-[999]"
        style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))' }}
      />
    </div>
  );
};

export default MarineLife;
