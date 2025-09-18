import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ScrollAnimationOptions {
  trigger?: string;
  start?: string;
  end?: string;
  scrub?: boolean | number;
  prefersReduceMotionStyle?: {
    x?: number;
    y?: number;
    rotation?: number;
    scale?: number;
    opacity?: number;
    filter?: string;
  };
  animation?: {
    x?: number;
    y?: number;
    rotation?: number;
    scale?: number;
    opacity?: number;
    zIndex?: number;
    filter?: string;
    };
  fromAnimation?: {
    x?: number;
    y?: number;
    rotation?: number;
    scale?: number;
    opacity?: number;
    zIndex?: number;
    filter?: string;
  };
  swimming?: boolean; // Add swimming wave motion
  swimmingIntensity?: number; // How intense the wave motion is
}

export const useScrollAnimation = <T extends HTMLElement>(
  options: ScrollAnimationOptions = {}
) => {
  const elementRef = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If reduced motion is preferred, set element to final state and return
    if (prefersReducedMotion) {
      const { prefersReduceMotionStyle = { x: 100, y: -50 } } = options;
      gsap.set(element, {
        ...prefersReduceMotionStyle,
        opacity: prefersReduceMotionStyle.opacity ?? 1
      });
      return;
    }

    const {
      trigger = element,
      start = "top bottom",
      end = "bottom top",
      scrub = 1,
      animation = { x: 100, y: -50 },
      fromAnimation = { x: -100, y: 50 },
      swimming = false,
      swimmingIntensity = 20
    } = options;

    // Create the scroll-triggered animation
    const ctx = gsap.context(() => {
      // Main scroll animation
      gsap.fromTo(element, 
        fromAnimation,
        {
          ...animation,
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub,
            toggleActions: "play none none reverse"
          }
        }
      );

      // Add swimming wave motion if enabled
      if (swimming) {
        // Create a timeline for complex swimming motion
        const swimTl = gsap.timeline({ repeat: -1 });
        
        // Vertical wave motion (swimming up and down)
        swimTl.to(element, {
          y: `+=${swimmingIntensity}`,
          duration: 2,
          ease: "sine.inOut",
          yoyo: true,
          repeat: 1
        }, 0);
        
        // Horizontal subtle sway (side to side swimming)
        swimTl.to(element, {
          x: "+=8",
          duration: 3,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        }, 0);
        
        // Rotation for natural fish movement
        swimTl.to(element, {
          rotation: "+=3",
          duration: 2.5,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        }, 0);

        // Scale pulsing for breathing/fin movement
        swimTl.to(element, {
          scaleX: 1.03,
          scaleY: 0.97,
          duration: 1.8,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        }, 0);

        // Subtle opacity variation for water effect
        swimTl.to(element, {
          opacity: "+=0.1",
          duration: 4,
          ease: "sine.inOut",
          yoyo: true,
          repeat: -1
        }, 0);
      }
    }, element);

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [options, prefersReducedMotion]);

  return elementRef;
};
