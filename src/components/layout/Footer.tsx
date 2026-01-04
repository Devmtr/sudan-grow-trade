import { Link } from 'react-router-dom';
import { Wheat, Mail, Phone, MapPin } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const Footer = () => {
  const { language, t } = useLanguage();

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-lg bg-primary-foreground/10 flex items-center justify-center">
                <Wheat className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="flex flex-col">
                <span className="font-bold text-lg leading-tight">
                  {language === 'ar' ? 'أقري سودان' : 'AgriSudan'}
                </span>
                <span className="text-xs opacity-70 leading-tight">
                  {language === 'ar' ? 'المركز الزراعي' : 'Hub'}
                </span>
              </div>
            </Link>
            <p className="text-sm opacity-80 leading-relaxed">
              {t('footer.tagline')}
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.quickLinks')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/marketplace" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {t('nav.marketplace')}
                </Link>
              </li>
              <li>
                <Link to="/insights" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {t('nav.insights')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {t('nav.about')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.support')}</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/help" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {language === 'ar' ? 'مركز المساعدة' : 'Help Center'}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {language === 'ar' ? 'الأسئلة الشائعة' : 'FAQ'}
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {t('footer.terms')}
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="text-sm opacity-80 hover:opacity-100 transition-opacity">
                  {t('footer.privacy')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold mb-4">{t('footer.contact')}</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2 text-sm opacity-80">
                <Mail className="w-4 h-4" />
                <span>contact@agrisudanhub.com</span>
              </li>
              <li className="flex items-center gap-2 text-sm opacity-80">
                <Phone className="w-4 h-4" />
                <span dir="ltr">+249 123 456 789</span>
              </li>
              <li className="flex items-start gap-2 text-sm opacity-80">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>{language === 'ar' ? 'الخرطوم، السودان' : 'Khartoum, Sudan'}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-primary-foreground/10">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm opacity-70">
              © {new Date().getFullYear()} AgriSudan Hub. {t('footer.rights')}.
            </p>
            <div className="flex items-center gap-4">
              <Link to="/terms" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                {t('footer.terms')}
              </Link>
              <Link to="/privacy" className="text-sm opacity-70 hover:opacity-100 transition-opacity">
                {t('footer.privacy')}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
