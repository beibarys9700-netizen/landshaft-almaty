import { Check } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeLeft, FadeRight } from './ScrollAnimation';

export function AboutSection() {
  const { t } = useI18n();

  return (
    <section className="py-24 bg-primary">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <FadeLeft>
            <div className="relative">
              <img
                src="/images/projects/modern-uchastok.jpg"
                alt={t.about.imageAlt}
                className="w-full h-[280px] sm:h-[400px] lg:h-[500px] object-cover rounded-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/50 to-transparent rounded-lg"></div>
            </div>
          </FadeLeft>

          {/* Content */}
          <FadeRight delay={200}>
            <div>
              <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.about.title}</p>
              <h2 className="font-heading text-4xl md:text-5xl text-text-light tracking-wide mb-6 leading-tight">
                {t.about.description}
              </h2>

              {/* Features */}
              <div className="space-y-6 mt-8">
                {t.about.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-text-light tracking-wide mb-1 uppercase">
                        {feature.title}
                      </h3>
                      <p className="text-text-muted text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </FadeRight>
        </div>
      </div>
    </section>
  );
}
