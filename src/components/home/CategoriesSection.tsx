import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Wheat, Droplets, Bean, Carrot, Apple, Leaf } from 'lucide-react';

const CategoriesSection = () => {
  const { t, language } = useLanguage();

  const categories = [
    { 
      id: 'cereals', 
      icon: Wheat, 
      label: t('category.cereals'),
      count: 3420,
      color: 'bg-amber-500/10 text-amber-600'
    },
    { 
      id: 'oilseeds', 
      icon: Droplets, 
      label: t('category.oilseeds'),
      count: 1890,
      color: 'bg-yellow-500/10 text-yellow-600'
    },
    { 
      id: 'pulses', 
      icon: Bean, 
      label: t('category.pulses'),
      count: 2150,
      color: 'bg-orange-500/10 text-orange-600'
    },
    { 
      id: 'vegetables', 
      icon: Carrot, 
      label: t('category.vegetables'),
      count: 4280,
      color: 'bg-emerald-500/10 text-emerald-600'
    },
    { 
      id: 'fruits', 
      icon: Apple, 
      label: t('category.fruits'),
      count: 1560,
      color: 'bg-red-500/10 text-red-600'
    },
    { 
      id: 'spices', 
      icon: Leaf, 
      label: t('category.spices'),
      count: 890,
      color: 'bg-green-500/10 text-green-600'
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/50">
      <div className="section-container">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-3">
            {language === 'ar' ? 'تصفح حسب الفئة' : 'Browse by Category'}
          </h2>
          <p className="text-muted-foreground">
            {language === 'ar' 
              ? 'اكتشف مجموعة واسعة من المحاصيل الزراعية السودانية'
              : 'Discover a wide variety of Sudanese agricultural products'}
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <Link
              key={category.id}
              to={`/marketplace?category=${category.id}`}
              className="group p-6 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-card transition-all duration-300 text-center animate-fade-in"
              style={{ animationDelay: `${index * 0.05}s` }}
            >
              <div className={`w-14 h-14 rounded-xl ${category.color} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform`}>
                <category.icon className="w-7 h-7" />
              </div>
              <h3 className="font-semibold text-foreground mb-1 text-sm">
                {category.label}
              </h3>
              <p className="text-xs text-muted-foreground">
                {category.count.toLocaleString()} {language === 'ar' ? 'قائمة' : 'listings'}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CategoriesSection;
