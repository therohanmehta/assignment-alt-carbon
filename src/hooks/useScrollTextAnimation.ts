import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from './useReducedMotion';

// Register ScrollTrigger plugin
gsap.registerPlugin(ScrollTrigger);

/**
 * Available animation types:
 * - blurSlide: Characters start blurred and slide from X offset (default)
 * - slideFromTop: Characters slide down from negative Y position without blur
 * - slideFromBottom: Characters slide up from positive Y position
 * - fadeIn: Characters fade in from transparent to opaque
 * - scaleIn: Characters scale and fade in from smaller size
 */
type AnimationType = 'blurSlide' | 'slideFromTop' | 'slideFromBottom' | 'fadeIn' | 'scaleIn';

interface ScrollTextAnimationOptions {
  animationType?: AnimationType;
  trigger?: string;
  start?: string;
  initialBlur?: string;
  initialXOffset?: number;
  initialYOffset?: number;
  initialOpacity?: number;
  initialScale?: number;
  staggerDelay?: number;
  blurBaseDuration?: number;
  blurDurationMultiplier?: number;
  positionBaseDuration?: number;
  positionDurationMultiplier?: number;
  blurEase?: string;
  positionEase?: string;
  globalDelay?: number; // Delay before the entire animation starts
}

export const useScrollTextAnimation = <T extends HTMLElement>(
  options: ScrollTextAnimationOptions = {}
) => {
  const elementRef = useRef<T>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (!element) return;

    // If reduced motion is preferred, just ensure text is visible
    if (prefersReducedMotion) {
      gsap.set(element, {
        opacity: 1,
        filter: "blur(0px)",
        x: 0,
        y: 0,
        scale: 1
      });
      return;
    }

    const {
      animationType = 'blurSlide',
      trigger = element,
      start = 'top 80%',
      initialBlur = '0.15em',
      initialXOffset = 0,
      initialYOffset = -50,
      initialOpacity = 0,
      initialScale = 0.8,
      staggerDelay = 0.05,
      blurBaseDuration = 1,
      blurDurationMultiplier = 0.05,
      positionBaseDuration = 0.08,
      positionDurationMultiplier = 0.9,
      blurEase = 'power2.inOut',
      positionEase = 'power2.out',
      globalDelay = 0
    } = options;

    const ctx = gsap.context(() => {
      // Split text into spans for individual character animation
      const text = element.textContent || '';
      const chars = text.split('').map((char) => {
        const span = document.createElement('span');
        span.textContent = char === ' ' ? '\u00A0' : char; // Use non-breaking space
        span.style.display = 'inline-block';
        return span;
      });

      // Replace original text with spans
      element.innerHTML = '';
      chars.forEach(span => element.appendChild(span));

      // Apply initial styles based on animation type
      const applyInitialStyles = (animationType: AnimationType) => {
        chars.forEach(char => {
          switch (animationType) {
            case 'blurSlide':
              char.style.filter = `blur(${initialBlur})`;
              char.style.transform = `translateX(${initialXOffset}px)`;
              break;
            case 'slideFromTop':
              char.style.transform = `translateY(${initialYOffset}px)`;
              break;
            case 'slideFromBottom':
              char.style.transform = `translateY(${Math.abs(initialYOffset)}px)`;
              break;
            case 'fadeIn':
              char.style.opacity = initialOpacity.toString();
              break;
            case 'scaleIn':
              char.style.opacity = initialOpacity.toString();
              char.style.transform = `scale(${initialScale})`;
              break;
          }
        });
      };

      // Apply animation based on type
      const animateChars = (animationType: AnimationType) => {
        chars.forEach((char, index) => {
          const duration = positionBaseDuration + (index * positionDurationMultiplier);
          const delay = globalDelay + (index * staggerDelay);

          switch (animationType) {
            case 'blurSlide': {
              const blurDuration = blurBaseDuration + (index * blurDurationMultiplier);
              // Blur animation
              gsap.to(char, {
                filter: 'blur(0em)',
                duration: blurDuration,
                ease: blurEase,
                delay
              });
              // Position animation
              gsap.to(char, {
                x: 0,
                duration,
                ease: positionEase,
                delay
              });
              break;
            }

            case 'slideFromTop':
              gsap.to(char, {
                y: 0,
                duration,
                ease: positionEase,
                delay
              });
              break;

            case 'slideFromBottom':
              gsap.to(char, {
                y: 0,
                duration,
                ease: positionEase,
                delay
              });
              break;

            case 'fadeIn':
              gsap.to(char, {
                opacity: 1,
                duration,
                ease: positionEase,
                delay
              });
              break;

            case 'scaleIn':
              gsap.to(char, {
                opacity: 1,
                scale: 1,
                duration,
                ease: positionEase,
                delay
              });
              break;
          }
        });
      };

      // Apply initial styles
      applyInitialStyles(animationType);

      // Create scroll trigger for the animation
      ScrollTrigger.create({
        trigger,
        start,
        onEnter: () => {
          animateChars(animationType);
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
