import { Star, ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeUp } from './ScrollAnimation';

export function Testimonials() {
  const { t } = useI18n();

  return (
    <section className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.testimonials.sectionLabel}</p>
            <h2 className="font-heading text-4xl md:text-5xl text-primary tracking-wide uppercase">
              {t.testimonials.title}
            </h2>
          </div>
        </FadeUp>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.testimonials.items.map((testimonial, index) => (
            <FadeUp key={index} delay={index * 150}>
              <div className="bg-white p-8 rounded-lg shadow-lg h-full">
                {/* Stars */}
                <div className="flex space-x-1 mb-4">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent text-accent" />
                  ))}
                </div>

                {/* Quote */}
                <p className="text-secondary text-sm leading-relaxed mb-6 italic">
                  &ldquo;{testimonial.text}&rdquo;
                </p>

                {/* Author */}
                <div className="border-t border-gray-100 pt-4">
                  <p className="font-heading text-primary tracking-wide">{testimonial.author}</p>
                  <p className="text-text-muted text-xs uppercase tracking-wider mt-1">{testimonial.source}</p>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>

        {/* CTA */}
        <FadeUp delay={450}>
          <div className="text-center mt-12">
            <a
              href="#"
              className="inline-flex items-center space-x-2 border-2 border-primary text-primary px-8 py-3 rounded-full text-sm font-medium uppercase tracking-wider hover:bg-primary hover:text-text-light transition-all"
            >
              <span>{t.testimonials.cta}</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
