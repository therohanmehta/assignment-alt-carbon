import { useRef, type RefObject,  } from 'react';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from './useReducedMotion';

gsap.registerPlugin(useGSAP, SplitText);

interface TextAnimationOptions {
  /** Initial blur amount (default: "0.15em") */
  initialBlur?: string;
  /** Initial x offset multiplier (default: 20) */
  initialXOffset?: number;
  /** Stagger delay between characters (default: 0.1) */
  staggerDelay?: number;
  /** Base duration for blur animation (default: 1.25) */
  blurBaseDuration?: number;
  /** Duration multiplier for blur animation (default: 1) */
  blurDurationMultiplier?: number;
  /** Base duration for position/opacity animation (default: 1) */
  positionBaseDuration?: number;
  /** Duration multiplier for position/opacity animation (default: 0.85) */
  positionDurationMultiplier?: number;
  /** Blur animation easing (default: "power2.inOut") */
  blurEase?: string;
  /** Position/opacity animation easing (default: "power2.out") */
  positionEase?: string;
  /** Delay before animation starts (default: 0) */
  delay?: number;
}

export function useTextAnimation<T extends HTMLElement>(
  options: TextAnimationOptions = {}
): RefObject<T | null> {
  const elementRef = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  const {
    initialBlur = "0.15em",
    initialXOffset = 20,
    staggerDelay = 0.1,
    blurBaseDuration = 1.25,
    blurDurationMultiplier = 1,
    positionBaseDuration = 1,
    positionDurationMultiplier = 0.85,
    blurEase = "power2.inOut",
    positionEase = "power2.out",
    delay = 0
  } = options;

  useGSAP(() => {
    if (elementRef.current) {
      const element = elementRef.current;
      
      // If reduced motion is preferred, just ensure text is visible and return
      if (prefersReducedMotion) {
        gsap.set(element, {
          opacity: 1,
          filter: "blur(0px)",
          x: 0
        });
        return;
      }

      const splitText = new SplitText(element, { type: "chars" });
      const chars = splitText.chars;

      gsap.set(chars, {
        filter: `blur(${initialBlur})`,
        xPercent: (i) => (i + 1) * initialXOffset,
        opacity: 0.8
      });

      const tl = gsap.timeline({ delay });

      tl.to(chars, {
        filter: "blur(0px)",
        stagger: {
          from: "start",
          each: staggerDelay
        },
        duration: (i) => blurBaseDuration + i * blurDurationMultiplier,
        ease: blurEase
      });

      tl.to(chars, {
        xPercent: 0,
        opacity: 1,
        stagger: {
          from: "start",
          each: staggerDelay
        },
        duration: (i) => positionBaseDuration + i * positionDurationMultiplier,
        ease: positionEase
      }, "<");

      return () => {
        splitText.revert();
      };
    }
  }, { scope: elementRef, dependencies: [prefersReducedMotion] });

  return elementRef;
}

export function useHeroTextAnimation<T extends HTMLElement>() {
  return useTextAnimation<T>({
    initialBlur: "0.15em",
    initialXOffset: 20,
    staggerDelay: 0.1,
    blurBaseDuration: 1.25,
    blurDurationMultiplier: 1,
    positionBaseDuration: 1,
    positionDurationMultiplier: 0.85,
    blurEase: "power2.inOut",
    positionEase: "power2.out"
  });
}

export function useQuickTextAnimation<T extends HTMLElement>() {
  return useTextAnimation<T>({
    initialBlur: "0.1em",
    initialXOffset: 10,
    staggerDelay: 0.05,
    blurBaseDuration: 0.6,
    blurDurationMultiplier: 0.3,
    positionBaseDuration: 0.5,
    positionDurationMultiplier: 0.4,
    blurEase: "power2.inOut",
    positionEase: "power2.out"
  });
}

export function useSlowTextAnimation<T extends HTMLElement>() {
  return useTextAnimation<T>({
    initialBlur: "0.2em",
    initialXOffset: 30,
    staggerDelay: 0.15,
    blurBaseDuration: 2,
    blurDurationMultiplier: 1.5,
    positionBaseDuration: 1.8,
    positionDurationMultiplier: 1.2,
    blurEase: "power2.inOut",
    positionEase: "power2.out"
  });
}
