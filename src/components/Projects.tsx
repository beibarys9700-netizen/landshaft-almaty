import { useI18n } from '../i18n/I18nContext';
import { FadeUp, ScaleIn } from './ScrollAnimation';

export function Projects() {
  const { t } = useI18n();

  const projects = [
    {
      image: '/images/projects/горный дом.png',
      title: 'Горный дом',
      year: '2024',
      subtitle: 'landshaft',
    },
    {
      image: '/images/projects/dom-rayta.jpg',
      title: 'Дом Райта',
      year: '2023',
      subtitle: 'landshaft',
    },
    {
      image: '/images/projects/добрыня.png',
      title: 'Добрыня',
      year: '2024',
      subtitle: 'landshaft',
    },
    {
      image: '/images/projects/сад камней.png',
      title: 'Сад камней',
      year: '2024',
      subtitle: 'landshaft',
    },
    {
      image: '/images/projects/modern-uchastok.jpg',
      title: 'Современный участок',
      year: '2023',
      subtitle: 'landshaft',
    },
    {
      image: '/images/projects/tsvetushchiy-sad.jpg',
      title: 'Цветущий сад',
      year: '2024',
      subtitle: 'result',
    },
  ];

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <FadeUp>
          <div className="text-center mb-16">
            <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.projects.sectionLabel}</p>
            <h2 className="font-heading text-4xl md:text-5xl text-primary tracking-wide uppercase">
              {t.projects.title}
            </h2>
          </div>
        </FadeUp>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4">
          {projects.map((project, index) => (
            <ScaleIn key={index} delay={index * 100}>
              <div className="relative group overflow-hidden rounded-lg cursor-pointer aspect-[3/4] sm:aspect-[4/5]">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay - always visible with project info */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/30 to-transparent">
                  <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-6">
                    <p className="text-accent/90 text-xs uppercase tracking-widest mb-1 italic">
                      {project.subtitle}
                    </p>
                    <h3 className="font-heading text-lg sm:text-2xl md:text-3xl text-text-light tracking-wider uppercase">
                      {project.title}
                    </h3>
                    <p className="text-text-light/70 text-sm mt-1">{project.year}</p>
                  </div>
                </div>

                {/* Pin icon in top right */}
                <div className="hidden md:block absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                  <svg className="w-5 h-5 text-text-light" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M16 12V4h1V2H7v2h1v8l-2 2v2h5.2v6h1.6v-6H18v-2l-2-2z" />
                  </svg>
                </div>
              </div>
            </ScaleIn>
          ))}
        </div>
      </div>
    </section>
  );
}
