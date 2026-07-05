import { useEffect, useRef, useState, type ReactNode } from 'react';

interface ScrollAnimationProps {
  children: ReactNode;
  animation?: 'fadeUp' | 'fadeDown' | 'fadeLeft' | 'fadeRight' | 'scale' | 'fade';
  delay?: number;
  duration?: number;
  className?: string;
  threshold?: number;
}

export function ScrollAnimation({
  children,
  animation = 'fadeUp',
  delay = 0,
  duration = 800,
  className = '',
  threshold = 0.1,
}: ScrollAnimationProps) {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setIsVisible(true), delay);
        } else {
          // Reset animation when out of view for re-animation on scroll back
          setIsVisible(false);
        }
      },
      { threshold }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, [delay, threshold]);

  const getAnimationStyles = () => {
    const baseTransition = `all ${duration}ms cubic-bezier(0.4, 0, 0.2, 1)`;
    
    if (!isVisible) {
      switch (animation) {
        case 'fadeUp':
          return { opacity: 0, transform: 'translateY(60px)', transition: baseTransition };
        case 'fadeDown':
          return { opacity: 0, transform: 'translateY(-60px)', transition: baseTransition };
        case 'fadeLeft':
          return { opacity: 0, transform: 'translateX(60px)', transition: baseTransition };
        case 'fadeRight':
          return { opacity: 0, transform: 'translateX(-60px)', transition: baseTransition };
        case 'scale':
          return { opacity: 0, transform: 'scale(0.8)', transition: baseTransition };
        case 'fade':
          return { opacity: 0, transition: baseTransition };
        default:
          return { opacity: 0, transform: 'translateY(60px)', transition: baseTransition };
      }
    }

    return { opacity: 1, transform: 'translate(0) scale(1)', transition: baseTransition };
  };

  return (
    <div ref={ref} style={getAnimationStyles()} className={className}>
      {children}
    </div>
  );
}

// Preset animation components for common use cases
export function FadeUp({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <ScrollAnimation animation="fadeUp" delay={delay} className={className}>
      {children}
    </ScrollAnimation>
  );
}

export function FadeLeft({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <ScrollAnimation animation="fadeLeft" delay={delay} className={className}>
      {children}
    </ScrollAnimation>
  );
}

export function FadeRight({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <ScrollAnimation animation="fadeRight" delay={delay} className={className}>
      {children}
    </ScrollAnimation>
  );
}

export function ScaleIn({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  return (
    <ScrollAnimation animation="scale" delay={delay} className={className}>
      {children}
    </ScrollAnimation>
  );
}
