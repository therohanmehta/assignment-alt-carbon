import React, { useEffect, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface SpriteAnimationProps {
  spriteUrl: string;
  frameCount: number;
  framesPerRow?: number;
  frameWidth: number;
  frameHeight: number;
  animationSpeed?: number; // milliseconds per frame
  loop?: boolean;
  autoPlay?: boolean;
  className?: string;
  style?: React.CSSProperties;
  onAnimationEnd?: () => void;
  ref?: React.RefObject<HTMLImageElement | null>;
}

const SpriteAnimation: React.FC<SpriteAnimationProps> = ({
  spriteUrl,
  frameCount,
  framesPerRow = frameCount, // Default to horizontal sprite sheet
  frameWidth,
  frameHeight,
  animationSpeed = 100,
  loop = true,
  autoPlay = true,
  className = '',
  style = {},
  onAnimationEnd,
  ref
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [currentFrame, setCurrentFrame] = useState(0);
  const [isPlaying, setIsPlaying] = useState(autoPlay && !prefersReducedMotion);

  // Update playing state when reduced motion preference changes
  useEffect(() => {
    if (prefersReducedMotion) {
      setIsPlaying(false);
      setCurrentFrame(0); // Show first frame when motion is reduced
    } else {
      setIsPlaying(autoPlay);
    }
  }, [prefersReducedMotion, autoPlay]);

  useEffect(() => {
    if (!isPlaying || prefersReducedMotion) return;

    const interval = setInterval(() => {
      setCurrentFrame(prevFrame => {
        const nextFrame = prevFrame + 1;
        
        if (nextFrame >= frameCount) {
          if (loop) {
            return 0;
          } else {
            setIsPlaying(false);
            onAnimationEnd?.();
            return frameCount - 1; // Stay on the last frame instead of going beyond
          }
        }
        
        return nextFrame;
      });
    }, animationSpeed);

    return () => clearInterval(interval);
  }, [isPlaying, frameCount, animationSpeed, loop, onAnimationEnd, prefersReducedMotion]);

  // Calculate the position of the current frame in the sprite sheet
  const frameX = (currentFrame % framesPerRow) * frameWidth;
  const frameY = Math.floor(currentFrame / framesPerRow) * frameHeight;

  const spriteStyle: React.CSSProperties = {
    width: `${frameWidth}px`,
    height: `${frameHeight}px`,
    backgroundImage: `url(${spriteUrl})`,
    backgroundPosition: `-${frameX}px -${frameY}px`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'auto',
    ...style
  };

  const play = () => !prefersReducedMotion && setIsPlaying(true);
  const pause = () => setIsPlaying(false);
  const reset = () => {
    setCurrentFrame(0);
    setIsPlaying(autoPlay && !prefersReducedMotion);
  };

  return (
    <div 
      ref={ref}
      className={className}
      style={spriteStyle}
      data-frame={currentFrame}
      data-playing={isPlaying}
    >
      {/* Expose control methods via ref if needed */}
      <div style={{ display: 'none' }} data-controls={{ play, pause, reset }} />
    </div>
  );
};

export default SpriteAnimation;
