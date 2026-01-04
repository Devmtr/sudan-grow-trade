import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import CropCard from '@/components/marketplace/CropCard';
import { sampleCrops } from '@/data/sampleData';

const FeaturedCrops = () => {
  const { t, dir, language } = useLanguage();

  const featuredCrops = sampleCrops.filter(crop => crop.featured).slice(0, 4);

  return (
    <section className="py-16 lg:py-24 bg-background">
      <div className="section-container">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-10">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-foreground mb-2">
              {language === 'ar' ? 'محاصيل مميزة' : 'Featured Crops'}
            </h2>
            <p className="text-muted-foreground">
              {language === 'ar' 
                ? 'أفضل المحاصيل المتاحة من بائعين موثوقين'
                : 'Top quality crops from verified sellers'}
            </p>
          </div>
          <Button asChild variant="outline" className="gap-2">
            <Link to="/marketplace">
              {t('common.viewAll')}
              <ArrowRight className={`w-4 h-4 ${dir === 'rtl' ? 'rotate-180' : ''}`} />
            </Link>
          </Button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredCrops.map((crop, index) => (
            <div 
              key={crop.id} 
              className="animate-fade-in"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <CropCard crop={crop} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedCrops;
