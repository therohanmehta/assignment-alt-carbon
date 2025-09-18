import { useParallax } from '../../hooks/useParallax';

interface BackgroundLayersProps {
  className?: string;
}

interface BackgroundLayerConfig {
  image: string;
  className?: string;
  style?: React.CSSProperties;
  useParallax?: boolean;
  opacity?: number;
}

const BACKGROUND_LAYERS: BackgroundLayerConfig[] = [
  {
    image: '/assets/sprites/Corals_Background_1920x2798_00000.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_Sea_1920x2798.png',
    className: 'absolute inset-0 w-full h-full',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    },
    useParallax: true
  },
  {
    image: '/assets/sprites/Corals_JustCorals_1920x2798_00000.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_Blue_1920x2798.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_Orange_1920x2798.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_Light_1920x2798_OVERLAY_04.png',
    className: 'absolute inset-0 opacity-25',
    opacity: 0.25
  },
  {
    image: '/assets/sprites/Corals_Violet&Pink_1920x2798.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_AddedLight_1920x2798_LIGHTERCOLOR_01.png',
    className: 'absolute inset-0 w-full h-full z-0 animate-sway motion-reduce:animate-none',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_AddedLight_1920x2798_SOFTLIGHT_02.png',
    className: 'absolute inset-0 w-full h-full z-0 animate-sway2 motion-reduce:animate-none',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_AddedLight_1920x2798_LINEARDODGE_03.png',
    className: 'absolute inset-0 w-full h-full z-10 animate-shimmer motion-reduce:animate-none',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  },
  {
    image: '/assets/sprites/Corals_Shadows_1920x2798_OVERLAY_05.png',
    className: 'absolute inset-0 w-full h-full z-0',
    style: {
      backgroundSize: '100% auto',
      backgroundPosition: 'top',
      backgroundRepeat: 'no-repeat'
    }
  }
];

const BackgroundLayers: React.FC<BackgroundLayersProps> = ({ className = '' }) => {
  const backgroundCoralRef = useParallax<HTMLDivElement>({ speed: 0.9 });

  return (
    <div className={`background-layers-container ${className}`}>
      {BACKGROUND_LAYERS.map((layer, index) => {
        const layerStyle = {
          backgroundImage: `url(${layer.image})`,
          ...layer.style
        };

        if (layer.useParallax) {
          return (
            <div
              key={`bg-layer-${index}`}
              ref={backgroundCoralRef}
              className={layer.className}
              style={layerStyle}
              role="presentation"
              aria-hidden="true"
            />
          );
        }

        return (
          <div
            key={`bg-layer-${index}`}
            className={layer.className}
            style={layerStyle}
            role="presentation"
            aria-hidden="true"
          />
        );
      })}
    </div>
  );
};

export default BackgroundLayers;
