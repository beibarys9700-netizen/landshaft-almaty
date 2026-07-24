import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeUp } from './ScrollAnimation';

export function Services() {
  const { t, language } = useI18n();

  const serviceImages = [
    '/images/services/landshaft-dizajn.jpg',
    '/images/services/ozelenenie.jpg',
    '/images/services/blagoustrojstvo.jpg',
  ];

  const serviceLinks = ['/services/landscape-design', '/services/landscaping', '/services/beautification'];

  const serviceDetails = [
    {
      features: language === 'ru'
        ? ['Проект ландшафта', '3D визуализация', 'Подбор растений', 'Освещение']
        : language === 'kz'
        ? ['Ландшафт жобасы', '3D визуализация', 'Өсімдіктерді таңдау', 'Жарықтандыру']
        : ['Landscape plan', '3D visualization', 'Plant selection', 'Lighting'],
    },
    {
      features: language === 'ru'
        ? ['Посадка деревьев', 'Газоны', 'Клумбы', 'Уход за садом']
        : language === 'kz'
        ? ['Ағаштарды отырғызу', 'Шөптер', 'Гүлзарлар', 'Бақша күтімі']
        : ['Tree planting', 'Lawns', 'Flower beds', 'Garden care'],
    },
    {
      features: language === 'ru'
        ? ['Мощение дорожек', 'Заборы', 'Зоны отдыха', 'Водные объекты']
        : language === 'kz'
        ? ['Жолдарды төсеу', 'Қоршаулар', 'Демалыс аймақтары', 'Су объектілері']
        : ['Path paving', 'Fences', 'Recreation areas', 'Water features'],
    },
  ];

  return (
    <section className="py-24 bg-bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.services.sectionLabel}</p>
            <h2 className="font-heading text-4xl md:text-5xl text-primary tracking-wide">
              {t.services.title}
            </h2>
          </div>
        </FadeUp>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {t.services.items.map((service, index) => (
            <FadeUp key={index} delay={index * 150}>
              <Link
                to={serviceLinks[index]}
                className="group bg-white rounded-lg overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 relative block h-full"
              >
                {/* Image */}
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={serviceImages[index]}
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  {/* Overlay on hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/50 to-transparent opacity-100 md:opacity-0 md:group-hover:opacity-100 transition-opacity duration-300">
                    {/* Features that slide up */}
                    <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6 transform translate-y-0 md:translate-y-full md:group-hover:translate-y-0 transition-transform duration-500">
                      <ul className="space-y-2">
                        {serviceDetails[index].features.map((feature, fIndex) => (
                          <li key={fIndex} className="flex items-center text-text-light text-xs sm:text-sm">
                            <div className="w-1.5 h-1.5 bg-accent rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="font-heading text-xl text-primary tracking-wide mb-3 uppercase group-hover:text-accent transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-secondary text-sm leading-relaxed mb-4">
                    {service.description}
                  </p>
                  <div className="inline-flex items-center text-accent text-sm font-medium uppercase tracking-wider group-hover:text-primary transition-colors">
                    {service.link}
                    <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-2 transition-transform" />
                  </div>
                </div>
              </Link>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}
