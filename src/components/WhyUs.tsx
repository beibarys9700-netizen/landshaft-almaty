import { Shield } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeLeft, FadeRight } from './ScrollAnimation';

export function WhyUs() {
  const { t, language } = useI18n();

  return (
    <section className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <FadeLeft>
            <div>
              <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.whyUs.sectionLabel}</p>
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-8 leading-tight uppercase">
                {t.whyUs.title}
              </h2>

              {/* Badge */}
              <div className="inline-flex items-center space-x-3 bg-white px-6 py-3 rounded-lg shadow-md mb-8">
                <Shield className="w-8 h-8 text-accent" />
                <span className="font-heading text-sm tracking-wider text-primary uppercase">
                  {language === 'ru' ? 'Гарантия качества' : language === 'kz' ? 'Сапа кепілдігі' : 'Quality Guarantee'}
                </span>
              </div>
            </div>
          </FadeLeft>

          {/* Reasons */}
          <div className="space-y-6">
            {t.whyUs.reasons.map((reason, index) => (
              <FadeRight key={index} delay={index * 150}>
                <div className="bg-white p-6 rounded-lg shadow-md hover:shadow-lg transition-shadow">
                  <div className="flex items-start space-x-4">
                    <span className="font-heading text-3xl text-accent font-bold">
                      {reason.number}
                    </span>
                    <div>
                      <h3 className="font-heading text-lg text-primary tracking-wide mb-2 uppercase">
                        {reason.title}
                      </h3>
                      <p className="text-secondary text-sm leading-relaxed">
                        {reason.description}
                      </p>
                    </div>
                  </div>
                </div>
              </FadeRight>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
