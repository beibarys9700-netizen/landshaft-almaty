import { useEffect, useRef, useState } from 'react';
import { useI18n } from '../i18n/I18nContext';

function useCountUp(end: number, duration: number, isVisible: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    let startTime: number;
    let animationFrame: number;

    const animate = (currentTime: number) => {
      if (!startTime) startTime = currentTime;
      const progress = Math.min((currentTime - startTime) / duration, 1);
      
      // Easing function for smooth animation
      const easeOutQuart = 1 - Math.pow(1 - progress, 4);
      setCount(Math.floor(easeOutQuart * end));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => {
      if (animationFrame) {
        cancelAnimationFrame(animationFrame);
      }
    };
  }, [isVisible, end, duration]);

  return count;
}

function StatItem({ 
  target, 
  suffix, 
  label, 
  isVisible, 
  delay 
}: { 
  target: number; 
  suffix: string; 
  label: string; 
  isVisible: boolean;
  delay: number;
}) {
  const count = useCountUp(target, 2000, isVisible);

  return (
    <div
      className={`text-center transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
      }`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      <div className="font-heading text-3xl sm:text-5xl md:text-6xl text-text-light tracking-wider mb-2">
        {count}{suffix}
      </div>
      <div className="text-text-muted text-sm uppercase tracking-widest">
        {label}
      </div>
    </div>
  );
}

export function Stats() {
  const { language } = useI18n();
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const stats = [
    { 
      target: 500, 
      suffix: '+', 
      label: language === 'ru' ? 'Проектов завершено' : language === 'kz' ? 'Аяқталған жобалар' : 'Projects Completed' 
    },
    { 
      target: 15, 
      suffix: '+', 
      label: language === 'ru' ? 'Лет опыта' : language === 'kz' ? 'Жылдық тәжірибе' : 'Years Experience' 
    },
    { 
      target: 5, 
      suffix: '★', 
      label: language === 'ru' ? 'Рейтинг клиентов' : language === 'kz' ? 'Клиенттер рейтингі' : 'Customer Rating' 
    },
  ];

  return (
    <section ref={ref} className="py-16 bg-primary">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8">
          {stats.map((stat, index) => (
            <StatItem
              key={index}
              target={stat.target}
              suffix={stat.suffix}
              label={stat.label}
              isVisible={isVisible}
              delay={index * 200}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
