interface StaticFishProps {
  className?: string;
}

interface FishConfig {
  src: string;
  alt: string;
  className: string;
  style?: React.CSSProperties;
}

const STATIC_FISH: FishConfig[] = [
  {
    src: "/assets/sprites/school-of-fishes.png",
    alt: "school of fishes",
    className: "absolute top-30 left-50 w-[500px] z-[99] animate-float motion-reduce:animate-none max-2xl:w-[29rem]",
    style: { filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }
  },
  {
    src: "/assets/sprites/school-striped-fish.png",
    alt: "school of striped fish",
    className: "absolute right-30 top-50 z-[99] animate-float motion-reduce:animate-none max-2xl:w-[15rem]",
    style: { filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.3))' }
  }
];

const StaticFish: React.FC<StaticFishProps> = ({ className = '' }) => {
  return (
    <div className={`static-fish-container ${className}`}>
      {STATIC_FISH.map((fish, index) => (
        <img
          key={`static-fish-${index}`}
          className={fish.className}
          src={fish.src}
          alt={fish.alt}
          style={fish.style}
        />
      ))}
    </div>
  );
};

export default StaticFish;
