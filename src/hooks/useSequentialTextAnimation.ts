import { useEffect } from 'react';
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

interface SequentialAnimationStep {
  animationType?: AnimationType;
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
  delayAfter?: number; // Delay before next animation starts
  delay?: number; // Delay before animation starts
}

interface SequentialTextAnimationOptions {
  trigger?: string;
  start?: string;
  steps: SequentialAnimationStep[];
}

export const useSequentialTextAnimation = <T extends HTMLElement[]>(
  elements: React.RefObject<T[number]>[],
  options: SequentialTextAnimationOptions
) => {
  const prefersReducedMotion = useReducedMotion();
  
  useEffect(() => {
    const validElements = elements
      .map(ref => ref.current)
      .filter((el): el is T[number] => el !== null);
    
    if (validElements.length === 0 || validElements.length !== options.steps.length) return;

    // If reduced motion is preferred, just make all elements visible
    if (prefersReducedMotion) {
      validElements.forEach(element => {
        gsap.set(element, {
          opacity: 1,
          filter: "blur(0px)",
          x: 0,
          y: 0,
          scale: 1
        });
      });
      return;
    }

    const {
      trigger = validElements[0],
      start = 'top 80%',
      steps
    } = options;

    const ctx = gsap.context(() => {
      // Prepare all elements by splitting text into spans
      const allChars = validElements.map((element, elementIndex) => {
        const text = element.textContent || '';
        const chars = text.split('').map((char) => {
          const span = document.createElement('span');
          span.textContent = char === ' ' ? '\u00A0' : char;
          span.style.display = 'inline-block';
          return span;
        });

        // Replace original text with spans
        element.innerHTML = '';
        chars.forEach(span => element.appendChild(span));

        // Apply initial styles based on step configuration
        const step = steps[elementIndex];
        if (!step) return [];
        
        const {
          animationType = 'blurSlide',
          initialBlur = '0.15em',
          initialXOffset = 0,
          initialYOffset = -50,
          initialOpacity = 0,
          initialScale = 0.8
        } = step;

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

        return chars;
      });

      // Create sequential animation function
      const animateSequentially = () => {
        let currentDelay = 0;

        allChars.forEach((chars, elementIndex) => {
          const step = steps[elementIndex];
          if (!step) return;
          
          const {
            animationType = 'blurSlide',
            staggerDelay = 0.05,
            blurBaseDuration = 1,
            blurDurationMultiplier = 0.05,
            positionBaseDuration = 0.08,
            positionDurationMultiplier = 0.9,
            blurEase = 'power2.inOut',
            positionEase = 'power2.out',
            delayAfter = 0.5
          } = step;

          chars.forEach((char, charIndex) => {
            const duration = positionBaseDuration + (charIndex * positionDurationMultiplier);
            const delay = currentDelay + (charIndex * staggerDelay);

            switch (animationType) {
              case 'blurSlide': {
                const blurDuration = blurBaseDuration + (charIndex * blurDurationMultiplier);
                gsap.to(char, {
                  filter: 'blur(0em)',
                  duration: blurDuration,
                  ease: blurEase,
                  delay
                });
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

          // Calculate delay for next element
          const maxCharDelay = (chars.length - 1) * staggerDelay;
          const maxDuration = positionBaseDuration + ((chars.length - 1) * positionDurationMultiplier);
          currentDelay += maxCharDelay + maxDuration + delayAfter;
        });
      };

      // Create scroll trigger for the sequential animation
      ScrollTrigger.create({
        trigger,
        start,
        onEnter: () => {
          animateSequentially();
        }
      });
    });

    return () => {
      ctx.revert();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [elements, options, prefersReducedMotion]);
};
