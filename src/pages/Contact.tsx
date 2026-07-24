import { ContactSection } from '../components/ContactSection';
import { InstagramSection } from '../components/InstagramSection';

export function Contact() {
  return (
    <main>
      {/* Hero Section */}
      <section className="bg-primary py-32">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="font-heading text-3xl sm:text-5xl md:text-6xl text-text-light tracking-wide mb-6 uppercase">
            Контакты
          </h1>
          <p className="text-text-muted text-lg leading-relaxed">
            Свяжитесь с нами для бесплатной консультации
          </p>
        </div>
      </section>

      <ContactSection />
      <InstagramSection />
    </main>
  );
}
