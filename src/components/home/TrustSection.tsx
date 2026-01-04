import { Shield, Globe, TrendingUp, Headphones } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';

const TrustSection = () => {
  const { language } = useLanguage();

  const features = [
    {
      icon: Shield,
      title: language === 'ar' ? 'بائعون موثقون' : 'Verified Sellers',
      description: language === 'ar' 
        ? 'جميع البائعين يخضعون لعملية تحقق صارمة لضمان الجودة والموثوقية'
        : 'All sellers undergo rigorous verification to ensure quality and reliability',
    },
    {
      icon: Globe,
      title: language === 'ar' ? 'وصول عالمي' : 'Global Reach',
      description: language === 'ar' 
        ? 'نربط المزارعين السودانيين بالمشترين المحليين والدوليين'
        : 'Connecting Sudanese farmers with local and international buyers',
    },
    {
      icon: TrendingUp,
      title: language === 'ar' ? 'رؤى السوق' : 'Market Insights',
      description: language === 'ar' 
        ? 'بيانات وتحليلات محدثة للسوق لمساعدتك في اتخاذ قرارات مدروسة'
        : 'Real-time market data and analytics to help you make informed decisions',
    },
    {
      icon: Headphones,
      title: language === 'ar' ? 'دعم مخصص' : 'Dedicated Support',
      description: language === 'ar' 
        ? 'فريق دعم متاح لمساعدتك في كل خطوة من خطوات التجارة'
        : 'Support team available to assist you at every step of your trade journey',
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            {language === 'ar' ? 'لماذا أقري سودان؟' : 'Why AgriSudan Hub?'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'منصة موثوقة مبنية على أساس الشفافية والجودة'
              : 'A trusted platform built on transparency and quality'}
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="text-center p-6 rounded-xl bg-card border border-border hover:border-primary/20 hover:shadow-card transition-all duration-300 animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                <feature.icon className="w-7 h-7 text-primary" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TrustSection;
