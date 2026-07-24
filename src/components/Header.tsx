import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Globe } from 'lucide-react';
import { useI18n } from '../i18n/I18nContext';
import type { Language } from '../i18n/translations';

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const location = useLocation();
  const { t, language, setLanguage } = useI18n();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { path: '/', label: t.nav.home },
    { path: '/about', label: t.nav.about },
    { path: '/services', label: t.nav.services, hasDropdown: true },
    { path: '/portfolio', label: t.nav.portfolio },
    { path: '/contact', label: t.nav.contact },
  ];

  const serviceLinks = [
    { path: '/services/landscape-design', label: t.services.items[0].title },
    { path: '/services/landscaping', label: t.services.items[1].title },
    { path: '/services/beautification', label: t.services.items[2].title },
  ];

  const languages: { code: Language; label: string }[] = [
    { code: 'ru', label: 'РУС' },
    { code: 'kz', label: 'ҚАЗ' },
    { code: 'en', label: 'ENG' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-primary/95 backdrop-blur-sm shadow-lg' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Left Nav - All links visible */}
          <div className="hidden md:flex items-center space-x-6">
            {navLinks.slice(0, 2).map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-text-light text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            {/* Services with dropdown */}
            <div className="relative">
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="flex items-center space-x-1 text-text-light text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
              >
                <span>{t.nav.services}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${isServicesOpen ? 'rotate-180' : ''}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {isServicesOpen && (
                <div className="absolute top-full left-0 mt-2 w-64 bg-primary border border-secondary rounded-lg shadow-xl">
                  {serviceLinks.map((link) => (
                    <Link
                      key={link.path}
                      to={link.path}
                      className="block px-4 py-3 text-text-light text-sm uppercase tracking-wider hover:bg-secondary hover:text-accent transition-colors first:rounded-t-lg last:rounded-b-lg"
                      onClick={() => setIsServicesOpen(false)}
                    >
                      {link.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            {/* Portfolio and Contact */}
            <Link
              to="/portfolio"
              className="text-text-light text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
            >
              {t.nav.portfolio}
            </Link>
            <Link
              to="/contact"
              className="text-text-light text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
            >
              {t.nav.contact}
            </Link>
          </div>

          {/* Logo */}
          <Link to="/" className="absolute left-1/2 transform -translate-x-1/2">
            <img src="/logo.svg" alt="Almaty Ozelenenie" className="h-12 sm:h-16" />
          </Link>

          {/* Right Nav */}
          <div className="hidden md:flex items-center space-x-6">
            {/* Instagram Icon */}
            <a
              href="https://www.instagram.com/almaty_ozelenenie/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-text-light hover:text-accent transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
              </svg>
            </a>
            <div className="relative">
              <button
                onClick={() => setIsLangOpen(!isLangOpen)}
                className="flex items-center space-x-1 text-text-light text-sm font-medium hover:text-accent transition-colors"
              >
                <Globe className="w-4 h-4" />
                <span>{language.toUpperCase()}</span>
              </button>
              {isLangOpen && (
                <div className="absolute top-full right-0 mt-2 w-24 bg-primary border border-secondary rounded-lg shadow-xl">
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setLanguage(lang.code);
                        setIsLangOpen(false);
                      }}
                      className={`block w-full text-left px-4 py-2 text-sm uppercase tracking-wider hover:bg-secondary transition-colors first:rounded-t-lg last:rounded-b-lg ${
                        language === lang.code ? 'text-accent' : 'text-text-light'
                      }`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-text-light"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-primary border-t border-secondary">
          <div className="px-4 py-6 space-y-4">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="block text-text-light text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <div className="border-t border-secondary pt-4">
              <p className="text-text-muted text-xs uppercase tracking-wider mb-2">{t.nav.services}</p>
              {serviceLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="block py-2 text-text-light text-sm hover:text-accent transition-colors"
                >
                  {link.label}
                </Link>
              ))}
            </div>
            <div className="border-t border-secondary pt-4">
              <p className="text-text-muted text-xs uppercase tracking-wider mb-2">Язык</p>
              <div className="flex space-x-4">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => setLanguage(lang.code)}
                    className={`text-sm uppercase tracking-wider ${
                      language === lang.code ? 'text-accent' : 'text-text-light'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
