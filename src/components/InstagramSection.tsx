import { ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeUp, ScaleIn } from './ScrollAnimation';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export function InstagramSection() {
  const { t } = useI18n();

  const instagramImages = [
    { src: '/images/projects/двор-с-гацоном.png', alt: 'Двор с газоном' },
    { src: '/images/projects/топиарные-кустарники.png', alt: 'Топиарные кустарники' },
    { src: '/images/projects/сад-с-дорожкой.png', alt: 'Сад с дорожкой' },
    { src: '/images/projects/розы-и-лаванда.png', alt: 'Розы и лаванда' },
  ];

  return (
    <section className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.instagram.sectionLabel}</p>
            <h2 className="font-heading text-4xl md:text-5xl text-text-light tracking-wide uppercase">
              {t.instagram.title}
            </h2>
            <p className="text-text-muted mt-4 max-w-2xl mx-auto">
              {t.instagram.description}
            </p>
          </div>
        </FadeUp>

        {/* Instagram Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
          {instagramImages.map((image, index) => (
            <ScaleIn key={index} delay={index * 100}>
              <a
                href="https://www.instagram.com/almaty_ozelenenie/"
                target="_blank"
                rel="noopener noreferrer"
                className="relative group overflow-hidden rounded-lg aspect-square block"
              >
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-primary/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <InstagramIcon className="w-8 h-8 text-text-light" />
                </div>
              </a>
            </ScaleIn>
          ))}
        </div>

        {/* Follow Button */}
        <FadeUp delay={400}>
          <div className="text-center">
            <a
              href="https://www.instagram.com/almaty_ozelenenie/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 border-2 border-text-light text-text-light px-8 py-3 rounded-full text-sm font-medium uppercase tracking-wider hover:bg-text-light hover:text-primary transition-all"
            >
              <InstagramIcon className="w-5 h-5" />
              <span>{t.instagram.follow}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
