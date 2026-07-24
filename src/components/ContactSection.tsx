import { useState } from 'react';
import { Phone } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import { FadeLeft, FadeRight } from './ScrollAnimation';

export function ContactSection() {
  const { t } = useI18n();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Заявка с сайта: ${formData.service || 'Консультация'}`);
    const body = encodeURIComponent(
      `Имя: ${formData.name}\nТелефон: ${formData.phone}\nEmail: ${formData.email}\nУслуга: ${formData.service}\n\nСообщение:\n${formData.message}`
    );
    window.open(`mailto:info@almaty-ozelenenie.kz?subject=${subject}&body=${body}`, '_blank');
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Content */}
          <FadeLeft>
            <div>
              <p className="text-accent text-sm uppercase tracking-widest mb-4">{t.contact.sectionLabel}</p>
              <h2 className="font-heading text-3xl md:text-4xl text-primary tracking-wide mb-6 leading-tight uppercase">
                {t.contact.title}
              </h2>
              <p className="text-secondary leading-relaxed mb-8">
                {t.contact.description}
              </p>

              {/* Phone */}
              <a
                href={`tel:${t.contact.phone.replace(/\D/g, '')}`}
                className="inline-flex items-center space-x-3 text-primary hover:text-accent transition-colors group"
              >
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent/20 transition-colors">
                  <Phone className="w-6 h-6 text-accent" />
                </div>
                <span className="font-heading text-2xl tracking-wider">{t.contact.phone}</span>
              </a>
            </div>
          </FadeLeft>

          {/* Form */}
          <FadeRight delay={200}>
            <div className="bg-bg-light p-5 sm:p-8 rounded-lg">
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Name */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    {t.contact.form.name}
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={t.contact.form.namePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    {t.contact.form.email}
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder={t.contact.form.emailPlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                    required
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    {t.contact.form.phone}
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder={t.contact.form.phonePlaceholder}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all"
                  />
                </div>

                {/* Service */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    {t.contact.form.service}
                  </label>
                  <select
                    name="service"
                    value={formData.service}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all bg-white"
                  >
                    <option value="">{t.contact.form.servicePlaceholder}</option>
                    <option value="landscape-design">{t.services.items[0].title}</option>
                    <option value="landscaping">{t.services.items[1].title}</option>
                    <option value="beautification">{t.services.items[2].title}</option>
                  </select>
                </div>

                {/* Message */}
                <div>
                  <label className="block text-sm font-medium text-primary mb-2 uppercase tracking-wider">
                    {t.contact.form.message}
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder={t.contact.form.messagePlaceholder}
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-accent focus:border-transparent outline-none transition-all resize-none"
                  />
                </div>

                {/* Submit */}
                <button
                  type="submit"
                  className="w-full bg-primary text-text-light py-4 rounded-lg font-heading text-lg tracking-wider uppercase hover:bg-secondary transition-colors"
                >
                  {t.contact.form.submit}
                </button>
              </form>
            </div>
          </FadeRight>
        </div>
      </div>
    </section>
  );
}
