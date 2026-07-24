import { useState } from 'react';
import { useI18n } from '../i18n/I18nContext';

export function Portfolio() {
  const { t } = useI18n();
  const [selectedFilter, setSelectedFilter] = useState('all');

  const projectImages = [
    { src: '/images/projects/двор-с-гацоном.png', category: 'design', title: 'Двор с газоном', year: '2024' },
    { src: '/images/projects/топиарные-кустарники.png', category: 'landscaping', title: 'Топиарные кустарники', year: '2024' },
    { src: '/images/projects/сад-с-дорожкой.png', category: 'beautification', title: 'Сад с дорожкой', year: '2024' },
    { src: '/images/projects/двор-с-бассейном.png', category: 'design', title: 'Двор с бассейном', year: '2024' },
    { src: '/images/projects/дорожка-через-газон.png', category: 'landscaping', title: 'Дорожка через газон', year: '2024' },
    { src: '/images/projects/розы-и-лаванда.png', category: 'landscaping', title: 'Розы и лаванда', year: '2024' },
    { src: '/images/projects/газон-с-поливом.png', category: 'beautification', title: 'Газон с поливом', year: '2024' },
  ];

  const filters = [
    { value: 'all', label: 'Все' },
    { value: 'design', label: 'Дизайн' },
    { value: 'landscaping', label: 'Озеленение' },
    { value: 'beautification', label: 'Благоустройство' },
  ];

  const filteredProjects = selectedFilter === 'all'
    ? projectImages
    : projectImages.filter(p => p.category === selectedFilter);

  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl text-text-light tracking-wide mb-6 uppercase">
            {t.projects.title}
          </h1>
          <p className="text-text-muted text-lg leading-relaxed">
            {t.projects.sectionLabel}
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="py-8 bg-bg-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setSelectedFilter(filter.value)}
                className={`px-6 py-3 rounded-full text-sm font-medium uppercase tracking-wider transition-all ${
                  selectedFilter === filter.value
                    ? 'bg-accent text-text-light'
                    : 'bg-white text-primary hover:bg-accent hover:text-text-light'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {filteredProjects.map((project, index) => (
              <div key={index} className="relative group overflow-hidden rounded-lg cursor-pointer">
                <img
                  src={project.src}
                  alt={project.title}
                  className="w-full h-64 md:h-80 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="absolute bottom-0 left-0 right-0 p-6">
                    <p className="text-accent text-xs uppercase tracking-widest mb-2">landshaft</p>
                    <h3 className="font-heading text-2xl text-text-light tracking-wider uppercase">
                      {project.title}
                    </h3>
                    <p className="text-text-light/80 text-sm mt-1">{project.year}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
