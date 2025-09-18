import SpriteAnimation from '../SpriteAnimation';

interface CoralClustersProps {
  className?: string;
}

interface CoralClusterConfig {
  spriteUrl: string;
  frameCount: number;
  framesPerRow: number;
  frameWidth: number;
  frameHeight: number;
  animationSpeed: number;
  className: string;
}

const CORAL_CLUSTERS: CoralClusterConfig[] = [
  {
    spriteUrl: "/assets/sprites/coral-cluster-01.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 594,
    frameHeight: 594,
    animationSpeed: 200,
    className: "absolute left-[37.5%] top-[129vh] z-[99] max-2xl:left-[30%] max-2xl:top-[110vh]"
  },
  {
    spriteUrl: "/assets/sprites/coral-cluster-02.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 544,
    frameHeight: 544,
    animationSpeed: 200,
    className: "absolute right-[5.2%] top-[17%] z-[80] max-2xl:right-[3%] max-2xl:top-[13%]"
  },
  {
    spriteUrl: "/assets/sprites/coral-cluster-03.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 871,
    frameHeight: 871,
    animationSpeed: 200,
    className: "absolute left-[2%] top-[17.9%] z-[80] max-2xl:-left-[1%] max-2xl:top-[15%]"
  },
  {
    spriteUrl: "/assets/sprites/coral-cluster-04.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 840,
    frameHeight: 840,
    animationSpeed: 200,
    className: "absolute left-[8%] top-[158vh] z-[99] max-2xl:left-[5%] max-2xl:top-[130vh]"
  },
  {
    spriteUrl: "/assets/sprites/orange-coral-cluster.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 550,
    frameHeight: 550,
    animationSpeed: 200,
    className: "absolute right-[0.1%] top-[152vh] z-[99]"
  },
  {
    spriteUrl: "/assets/sprites/blue-coral.png",
    frameCount: 12,
    framesPerRow: 12,
    frameWidth: 780,
    frameHeight: 780,
    animationSpeed: 200,
    className: "absolute right-[20%] top-[180vh] z-[99] scale-105 max-2xl:right-[10%] max-2xl:top-[155vh]"
  }
];

const CoralClusters: React.FC<CoralClustersProps> = ({ className = '' }) => {
  return (
    <div className={`coral-clusters-container ${className}`}>
      {CORAL_CLUSTERS.map((coral, index) => (
        <SpriteAnimation
          key={`coral-${index}`}
          spriteUrl={coral.spriteUrl}
          frameCount={coral.frameCount}
          framesPerRow={coral.framesPerRow}
          frameWidth={coral.frameWidth}
          frameHeight={coral.frameHeight}
          animationSpeed={coral.animationSpeed}
          loop={true}
          autoPlay={true}
          className={coral.className}
        />
      ))}
    </div>
  );
};

export default CoralClusters;
