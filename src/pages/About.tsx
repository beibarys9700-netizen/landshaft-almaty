import { Check } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

export function About() {
  const { t } = useI18n();

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl text-text-light tracking-wide mb-6">
            {t.aboutPage.title}
          </h1>
          <p className="text-text-muted text-lg leading-relaxed">
            {t.aboutPage.subtitle}
          </p>
        </div>
      </section>

      {/* Content Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            {/* Left Content */}
            <div>
              <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.aboutPage.whoAreWe}</p>
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-8 leading-tight uppercase">
                {t.aboutPage.mainTitle}
              </h2>

              <div className="space-y-6">
                {t.aboutPage.paragraphs.map((paragraph, index) => (
                  <p key={index} className="text-secondary leading-relaxed">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>

            {/* Right Content - Features */}
            <div className="bg-bg-light p-8 rounded-lg">
              <div className="space-y-6">
                {t.about.features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-accent/20 flex items-center justify-center mt-1">
                      <Check className="w-4 h-4 text-accent" />
                    </div>
                    <div>
                      <h3 className="font-heading text-lg text-primary tracking-wide mb-2 uppercase">
                        {feature.title}
                      </h3>
                      <p className="text-secondary text-sm leading-relaxed">
                        {feature.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Image Section */}
      <section className="bg-primary py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <img
              src="https://images.unsplash.com/photo-1585320806297-9794b3e4eeae?w=800&q=80"
              alt="Landscape work"
              className="w-full h-56 sm:h-80 object-cover rounded-lg"
            />
            <img
              src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
              alt="Garden design"
              className="w-full h-56 sm:h-80 object-cover rounded-lg"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
