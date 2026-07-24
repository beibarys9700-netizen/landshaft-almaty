import { Link } from 'react-router-dom';
import { MapPin, Phone, Mail } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';

const FacebookIcon = () => (
  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const InstagramIcon = () => (
  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="bg-primary text-text-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 sm:gap-12">
          {/* Logo & Tagline */}
          <div className="space-y-4">
            <Link to="/" className="inline-block">
              <img src="/logo.svg" alt="Almaty Ozelenenie" className="h-20 invert" />
            </Link>
            <p className="font-heading text-lg tracking-wide">{t.footer.tagline}</p>
            <p className="text-text-muted text-sm">{t.footer.description}</p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-heading text-sm tracking-wider mb-4">{t.footer.quickLinks}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.nav.home}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.nav.about}
                </Link>
              </li>
              <li>
                <Link to="/portfolio" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.nav.portfolio}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.nav.contact}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-heading text-sm tracking-wider mb-4">{t.footer.services}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/services/landscape-design" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.services.items[0].title}
                </Link>
              </li>
              <li>
                <Link to="/services/landscaping" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.services.items[1].title}
                </Link>
              </li>
              <li>
                <Link to="/services/beautification" className="text-text-muted text-sm hover:text-accent transition-colors">
                  {t.services.items[2].title}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-sm tracking-wider mb-4">{t.footer.contact}</h4>
            <ul className="space-y-3">
              <li className="flex items-start space-x-3">
                <MapPin className="w-4 h-4 text-accent mt-0.5" />
                <span className="text-text-muted text-sm">{t.footer.address}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Phone className="w-4 h-4 text-accent" />
                <span className="text-text-muted text-sm">{t.footer.phone}</span>
              </li>
              <li className="flex items-center space-x-3">
                <Mail className="w-4 h-4 text-accent" />
                <span className="text-text-muted text-sm">{t.footer.email}</span>
              </li>
            </ul>
            <div className="flex space-x-4 mt-4">
              <a href="#" className="text-text-muted hover:text-accent transition-colors">
                <FacebookIcon />
              </a>
              <a href="https://www.instagram.com/almaty_ozelenenie/" target="_blank" rel="noopener noreferrer" className="text-text-muted hover:text-accent transition-colors">
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 text-center">
          <p className="text-text-muted text-sm">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
