import { useScrollTextAnimation } from '../../hooks/useScrollTextAnimation';

interface ContentSectionProps {
  className?: string;
}

const ContentSection: React.FC<ContentSectionProps> = ({ className = '' }) => {
  const introducingRef = useScrollTextAnimation<HTMLHeadingElement>({
    start: 'top 80%',
    initialBlur: '0.15em',
    initialXOffset: 0,
    staggerDelay: 0.05,
    blurBaseDuration: 1,
    blurDurationMultiplier: 0.05,
    positionBaseDuration: 0.08,
    positionDurationMultiplier: 0.9,
    blurEase: 'power2.inOut',
    positionEase: 'power2.out',
    globalDelay: 0
  });

  const enhancedRockRef = useScrollTextAnimation<HTMLHeadingElement>({
    start: 'top 80%',
    initialBlur: '0.15em',
    initialXOffset: 0,
    staggerDelay: 0.008,
    blurBaseDuration: 1,
    blurDurationMultiplier: 0.099,
    positionBaseDuration: 0.08,
    positionDurationMultiplier: 0.9,
    blurEase: 'power2.inOut',
    positionEase: 'power2.out',
    globalDelay: 1
  });

  const quoteRef = useScrollTextAnimation<HTMLHeadingElement>({
    animationType: 'slideFromBottom',
    start: 'top 80%',
    initialYOffset: -120,
    staggerDelay: 0.019,
    positionBaseDuration: 0.8,
    positionDurationMultiplier: 0.009,
    positionEase: 'power2.out',
    globalDelay: 2.5
  });

  const authorRef = useScrollTextAnimation<HTMLHeadingElement>({
    animationType: 'slideFromBottom',
    start: 'top 80%',
    initialYOffset: -110,
    staggerDelay: 0.019,
    positionBaseDuration: 0.9,
    positionDurationMultiplier: 0.009,
    positionEase: 'power2.inOut',
    globalDelay: 3.9
  });


  return (
    <section className={`relative h-[1500px] -mt-[750px] ${className}`}>
      <div
        className="absolute inset-0 w-full h-full z-0"
        style={{
          backgroundImage: 'url(/background/lines.svg)',
          backgroundSize: '100% auto',
          backgroundPosition: 'top',
          backgroundRepeat: 'no-repeat'
        }}
        role="presentation"
        aria-hidden="true"
      />

      <div className="relative z-10 h-full pt-80 flex flex-col items-center justify-center gap-8">
        <div
          className="absolute left-1/2 -translate-x-1/2 z-0"
        >
          <img src="/assets/sprites/opacity-bg.png" alt="bg" />
        </div>
        
        <div className="relative z-10 flex flex-col items-center justify-center gap-8">
          <h2
            ref={introducingRef}
            className="text-6xl font-display font-light italic"
          >
            Introducing
          </h2>
          
          <span
            ref={enhancedRockRef}
            className="text-8xl w-[700px] uppercase font-bold font-display text-center"
          >
            Enhanced rock <br /> weathering
          </span>
          
          <div className="text-center font-sans mt-6">
            <p
              ref={quoteRef}
              className="overflow-hidden mb-2 w-[620px] font-display text-5xl font-light italic leading-tight"
            >
              "Any sufficiently advanced technology is <br />{' '}
              indistinguishable from magic. "
            </p>
            
            <p
              ref={authorRef}
              className="italic overflow-hidden font-display text-3xl mt-6 font-medium"
            >
              {' '}
              Isaac Asimov
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContentSection;
