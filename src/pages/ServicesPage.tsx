import { Link, useLocation } from 'react-router-dom';
import { useI18n } from '../i18n/I18nContext';

export function Services() {
  const { t } = useI18n();
  const location = useLocation();

  const serviceLinks = [
    { path: '/services/landscape-design', label: t.services.items[0].title },
    { path: '/services/landscaping', label: t.services.items[1].title },
    { path: '/services/beautification', label: t.services.items[2].title },
  ];

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.servicesPage.roofing.subtitle}</p>
          <h1 className="font-heading text-5xl md:text-6xl text-text-light tracking-wide mb-6">
            {t.servicesPage.roofing.mainTitle}
          </h1>
          <p className="text-text-muted text-lg leading-relaxed max-w-3xl mx-auto">
            {t.servicesPage.roofing.mainDescription}
          </p>
        </div>
      </section>

      {/* Service Detail Sections */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Landscaping Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-6 uppercase">
                {t.servicesPage.roofing.repairTitle}
              </h2>
              <p className="text-secondary leading-relaxed mb-6">
                {t.servicesPage.roofing.repairDescription}
              </p>
              <ul className="space-y-4">
                {t.servicesPage.roofing.repairBullets.map((bullet, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                    <p className="text-secondary text-sm leading-relaxed">{bullet}</p>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&q=80"
                alt="Landscaping"
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>
          </div>

          {/* Design Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
            <div className="order-2 lg:order-1">
              <img
                src="https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&q=80"
                alt="Landscape Design"
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>
            <div className="order-1 lg:order-2">
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-6 uppercase">
                {t.services.items[0].title}
              </h2>
              <p className="text-secondary leading-relaxed mb-6">
                {t.services.items[0].description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-accent text-text-light px-8 py-3 rounded-lg font-heading text-sm tracking-wider uppercase hover:bg-accent-dark transition-colors"
              >
                {t.contact.form.submit}
              </Link>
            </div>
          </div>

          {/* Beautification Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-6 uppercase">
                {t.services.items[2].title}
              </h2>
              <p className="text-secondary leading-relaxed mb-6">
                {t.services.items[2].description}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center bg-accent text-text-light px-8 py-3 rounded-lg font-heading text-sm tracking-wider uppercase hover:bg-accent-dark transition-colors"
              >
                {t.contact.form.submit}
              </Link>
            </div>
            <div>
              <img
                src="https://images.unsplash.com/photo-1588880331179-bc9b93a8cb5e?w=800&q=80"
                alt="Beautification"
                className="w-full h-[400px] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Services Navigation */}
      <section className="py-16 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {serviceLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`px-6 py-3 rounded-full text-sm font-medium uppercase tracking-wider transition-all ${
                  location.pathname === link.path
                    ? 'bg-accent text-text-light'
                    : 'bg-white text-primary hover:bg-accent hover:text-text-light'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
