import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

interface ParallaxOptions {
  speed?: number; // Parallax speed multiplier (0.1 = slow, 1 = normal speed, 2 = fast)
  direction?: 'vertical' | 'horizontal' | 'both';
  trigger?: string | HTMLElement;
  start?: string;
  end?: string;
  ease?: string;
  offset?: number; // Additional offset for fine-tuning
}

export const useParallax = <T extends HTMLElement>(
  options: ParallaxOptions = {}
) => {
  const elementRef = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If reduced motion is preferred, disable parallax effect
    if (prefersReducedMotion) {
      gsap.set(element, {
        x: 0,
        y: 0
      });
      return;
    }

    const {
      speed = 0.5,
      direction = 'vertical',
      trigger = element,
      start = 'top bottom',
      end = 'bottom top',
      ease = 'none',
      offset = 15
    } = options;

    const ctx = gsap.context(() => {
      const animation: { y?: string; x?: string } = {};

      // Calculate parallax movement based on direction
      if (direction === 'vertical') {
        animation.y = `${(speed - 1) * 100 + offset}%`;
      } else if (direction === 'horizontal') {
        animation.x = `${(speed - 1) * 100 + offset}%`;
      } else if (direction === 'both') {
        animation.y = `${(speed - 1) * 100 + offset}%`;
        animation.x = `${(speed - 1) * 50 + offset * 0.5}%`;
      }

      // Create the parallax scroll animation
      gsap.fromTo(element, 
        {
          y: direction === 'vertical' || direction === 'both' ? `${-(speed - 1) * 100 - offset}%` : 0,
          x: direction === 'horizontal' || direction === 'both' ? `${-(speed - 1) * 100 - offset}%` : 0,
        },
        {
          ...animation,
          ease,
          scrollTrigger: {
            trigger,
            start,
            end,
            scrub: true,
            invalidateOnRefresh: true
          }
        }
      );
    }, element);

    return () => {
      ctx.revert();
    };
  }, [options, prefersReducedMotion]);

  return elementRef;
};
