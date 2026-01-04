import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';

const CTASection = () => {
  const { language, dir } = useLanguage();

  return (
    <section className="py-16 lg:py-24 gradient-hero">
      <div className="section-container">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-4">
            {language === 'ar' 
              ? 'هل أنت مستعد لتوسيع نطاق تجارتك الزراعية؟'
              : 'Ready to Expand Your Agricultural Trade?'}
          </h2>
          <p className="text-lg text-primary-foreground/85 mb-8 leading-relaxed">
            {language === 'ar' 
              ? 'انضم إلى آلاف المزارعين والتجار الذين يستخدمون منصتنا للوصول إلى أسواق جديدة وتنمية أعمالهم'
              : 'Join thousands of farmers and traders using our platform to reach new markets and grow their business'}
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button
              asChild
              size="lg"
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 shadow-elevated text-base px-8"
            >
              <Link to="/register" className="gap-2">
                {language === 'ar' ? 'سجل كبائع' : 'Register as Seller'}
                <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="border-primary-foreground/30 text-primary-foreground hover:bg-primary-foreground/10 text-base px-8"
            >
              <Link to="/about">
                {language === 'ar' ? 'اعرف المزيد' : 'Learn More'}
              </Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
