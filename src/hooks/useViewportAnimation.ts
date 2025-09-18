import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ViewportAnimationOptions {
  trigger?: string;
  start?: string;
  direction?: 'left' | 'right' | 'up' | 'down' | 'diagonal-left' | 'diagonal-right';
  distance?: number;
  duration?: number;
  delay?: number;
  swimming?: boolean;
  swimmingIntensity?: number;
}

export const useViewportAnimation = <T extends HTMLElement>(
  options: ViewportAnimationOptions = {}
) => {
  const elementRef = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If reduced motion is preferred, set element to final position and return
    if (prefersReducedMotion) {
      const { direction = 'right', distance = 400 } = options;
      const movements = {
        left: { x: -distance, y: 0 },
        right: { x: distance, y: 0 },
        up: { x: 0, y: -distance },
        down: { x: 0, y: distance },
        'diagonal-left': { x: -distance, y: -distance * 0.6 },
        'diagonal-right': { x: distance, y: -distance * 0.6 }
      };
      
      gsap.set(element, {
        ...movements[direction],
        scale: 1.2,
        opacity: 1
      });
      return;
    }

    const {
      trigger = element,
      start = "top 80%",
      direction = 'right',
      distance = 400,
      duration = 3,
      delay = 0,
      swimming = true,
      swimmingIntensity = 15
    } = options;

    // Define movement directions
    const movements = {
      left: { x: -distance, y: 0 },
      right: { x: distance, y: 0 },
      up: { x: 0, y: -distance },
      down: { x: 0, y: distance },
      'diagonal-left': { x: -distance, y: -distance * 0.6 },
      'diagonal-right': { x: distance, y: -distance * 0.6 }
    };

    const ctx = gsap.context(() => {
      // Create the viewport-triggered animation
      ScrollTrigger.create({
        trigger,
        start,
        onEnter: () => {
          // Main movement animation
          gsap.to(element, {
            ...movements[direction],
            duration,
            delay,
            ease: "power2.out",
            scale: 1.2
          });

          // Add swimming motion if enabled
          if (swimming) {
            // Continuous swimming motion while moving off-screen
            gsap.to(element, {
              y: `+=${swimmingIntensity}`,
              duration: 2,
              ease: "sine.inOut",
              yoyo: true,
              repeat: Math.ceil(duration / 2),
              delay
            });

            // Subtle rotation for natural movement
            gsap.to(element, {
              rotation: direction.includes('left') ? -10 : 10,
              duration: duration * 0.7,
              ease: "power2.inOut",
              delay
            });

            // Scale pulsing for swimming effect
            gsap.to(element, {
              scaleX: 1.15,
              scaleY: 0.95,
              duration: 1.5,
              ease: "sine.inOut",
              yoyo: true,
              repeat: Math.ceil(duration / 1.5),
              delay
            });
          }
        }
      });
    }, element);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [options, prefersReducedMotion]);

  return elementRef;
};
