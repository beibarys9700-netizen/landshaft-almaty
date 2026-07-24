import { ChevronDown } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export function Hero() {
  const { t } = useI18n();

  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: 'smooth',
    });
  };

  return (
    <section className="relative h-dvh overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
          poster="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=1920&q=80"
        >
          <source src="/video.mp4" type="video/mp4" />
        </video>
        {/* Overlay */}
        <div className="absolute inset-0 bg-primary/60"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex flex-col items-center justify-center text-center px-4">
        {/* Logo */}
        <div className="mb-4 sm:mb-8">
          <svg viewBox="0 0 160 100" className="w-24 h-16 sm:w-40 sm:h-24 text-text-light mx-auto" fill="currentColor">
            <path d="M80 5 L130 50 L80 30 L30 50 Z" />
            <path d="M80 30 L125 60 L80 48 L35 60 Z" />
          </svg>
        </div>

        {/* Title */}
        <h1 className="font-heading text-4xl sm:text-6xl md:text-8xl lg:text-9xl text-text-light tracking-wider mb-4 whitespace-pre-line">
          {t.hero.title}
        </h1>

        {/* Subtitle */}
        <p className="text-text-light/80 text-lg md:text-xl tracking-wider mb-6 sm:mb-12">
          {t.hero.subtitle}
        </p>

        {/* CTA Button */}
        <a
          href="/contact"
          className="border-2 border-text-light text-text-light px-5 py-3 sm:px-8 sm:py-4 text-sm font-medium uppercase tracking-widest hover:bg-text-light hover:text-primary transition-all duration-300"
        >
          {t.hero.cta}
        </a>
      </div>

      {/* Scroll Indicator */}
      <button
        onClick={scrollToContent}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-text-light/70 hover:text-text-light transition-colors"
      >
        <div className="flex flex-col items-center space-y-2">
          <span className="text-xs uppercase tracking-widest">{t.hero.scroll}</span>
          <ChevronDown className="w-5 h-5 animate-bounce" />
        </div>
      </button>
    </section>
  );
}
