import React, { createContext, useContext, useState, useEffect } from 'react';

type Language = 'en' | 'ar';

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  dir: 'ltr' | 'rtl';
}

const translations: Record<Language, Record<string, string>> = {
  en: {
    // Navigation
    'nav.home': 'Home',
    'nav.marketplace': 'Marketplace',
    'nav.insights': 'Market Insights',
    'nav.about': 'About',
    'nav.contact': 'Contact',
    'nav.login': 'Login',
    'nav.register': 'Register',
    'nav.sellCrops': 'Sell Your Crops',
    
    // Hero
    'hero.title': 'Sudan\'s Premier Agricultural Marketplace',
    'hero.subtitle': 'Connecting farmers, traders, and international buyers in a trusted digital ecosystem',
    'hero.cta.browse': 'Browse Crops',
    'hero.cta.sell': 'Start Selling',
    'hero.stats.sellers': 'Verified Sellers',
    'hero.stats.crops': 'Crop Listings',
    'hero.stats.regions': 'Regions Covered',
    
    // Marketplace
    'marketplace.title': 'Agricultural Marketplace',
    'marketplace.subtitle': 'Discover quality crops from verified Sudanese farmers',
    'marketplace.search': 'Search crops, sellers, regions...',
    'marketplace.filter.category': 'Category',
    'marketplace.filter.region': 'Region',
    'marketplace.filter.price': 'Price Range',
    'marketplace.filter.all': 'All',
    'marketplace.sort': 'Sort by',
    'marketplace.sort.recent': 'Most Recent',
    'marketplace.sort.price.low': 'Price: Low to High',
    'marketplace.sort.price.high': 'Price: High to Low',
    
    // Crop Card
    'crop.perTon': 'per ton',
    'crop.available': 'Available',
    'crop.contact': 'Contact Seller',
    'crop.viewDetails': 'View Details',
    'crop.verified': 'Verified',
    'crop.featured': 'Featured',
    'crop.negotiable': 'Negotiable',
    
    // Categories
    'category.cereals': 'Cereals & Grains',
    'category.oilseeds': 'Oilseeds',
    'category.pulses': 'Pulses & Legumes',
    'category.vegetables': 'Vegetables',
    'category.fruits': 'Fruits',
    'category.spices': 'Spices & Herbs',
    
    // Regions
    'region.khartoum': 'Khartoum',
    'region.gezira': 'Gezira',
    'region.kassala': 'Kassala',
    'region.gedaref': 'Gedaref',
    'region.white.nile': 'White Nile',
    'region.blue.nile': 'Blue Nile',
    'region.northern': 'Northern',
    'region.darfur': 'Darfur',
    
    // Footer
    'footer.tagline': 'Empowering Sudanese agriculture through digital trade',
    'footer.quickLinks': 'Quick Links',
    'footer.support': 'Support',
    'footer.contact': 'Contact Us',
    'footer.rights': 'All rights reserved',
    'footer.terms': 'Terms of Service',
    'footer.privacy': 'Privacy Policy',
    
    // Common
    'common.loading': 'Loading...',
    'common.error': 'An error occurred',
    'common.retry': 'Retry',
    'common.viewAll': 'View All',
    'common.learnMore': 'Learn More',
  },
  ar: {
    // Navigation
    'nav.home': 'الرئيسية',
    'nav.marketplace': 'السوق',
    'nav.insights': 'رؤى السوق',
    'nav.about': 'من نحن',
    'nav.contact': 'اتصل بنا',
    'nav.login': 'تسجيل الدخول',
    'nav.register': 'التسجيل',
    'nav.sellCrops': 'بيع محاصيلك',
    
    // Hero
    'hero.title': 'السوق الزراعي الرائد في السودان',
    'hero.subtitle': 'نربط المزارعين والتجار والمشترين الدوليين في منظومة رقمية موثوقة',
    'hero.cta.browse': 'تصفح المحاصيل',
    'hero.cta.sell': 'ابدأ البيع',
    'hero.stats.sellers': 'بائعون معتمدون',
    'hero.stats.crops': 'قوائم المحاصيل',
    'hero.stats.regions': 'مناطق مغطاة',
    
    // Marketplace
    'marketplace.title': 'السوق الزراعي',
    'marketplace.subtitle': 'اكتشف محاصيل عالية الجودة من مزارعين سودانيين معتمدين',
    'marketplace.search': 'ابحث عن المحاصيل، البائعين، المناطق...',
    'marketplace.filter.category': 'الفئة',
    'marketplace.filter.region': 'المنطقة',
    'marketplace.filter.price': 'نطاق السعر',
    'marketplace.filter.all': 'الكل',
    'marketplace.sort': 'ترتيب حسب',
    'marketplace.sort.recent': 'الأحدث',
    'marketplace.sort.price.low': 'السعر: من الأقل للأعلى',
    'marketplace.sort.price.high': 'السعر: من الأعلى للأقل',
    
    // Crop Card
    'crop.perTon': 'للطن',
    'crop.available': 'متوفر',
    'crop.contact': 'تواصل مع البائع',
    'crop.viewDetails': 'عرض التفاصيل',
    'crop.verified': 'موثق',
    'crop.featured': 'مميز',
    'crop.negotiable': 'قابل للتفاوض',
    
    // Categories
    'category.cereals': 'الحبوب',
    'category.oilseeds': 'البذور الزيتية',
    'category.pulses': 'البقوليات',
    'category.vegetables': 'الخضروات',
    'category.fruits': 'الفواكه',
    'category.spices': 'التوابل والأعشاب',
    
    // Regions
    'region.khartoum': 'الخرطوم',
    'region.gezira': 'الجزيرة',
    'region.kassala': 'كسلا',
    'region.gedaref': 'القضارف',
    'region.white.nile': 'النيل الأبيض',
    'region.blue.nile': 'النيل الأزرق',
    'region.northern': 'الشمالية',
    'region.darfur': 'دارفور',
    
    // Footer
    'footer.tagline': 'تمكين الزراعة السودانية من خلال التجارة الرقمية',
    'footer.quickLinks': 'روابط سريعة',
    'footer.support': 'الدعم',
    'footer.contact': 'اتصل بنا',
    'footer.rights': 'جميع الحقوق محفوظة',
    'footer.terms': 'شروط الخدمة',
    'footer.privacy': 'سياسة الخصوصية',
    
    // Common
    'common.loading': 'جاري التحميل...',
    'common.error': 'حدث خطأ',
    'common.retry': 'إعادة المحاولة',
    'common.viewAll': 'عرض الكل',
    'common.learnMore': 'اعرف المزيد',
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguage] = useState<Language>('ar'); // Default to Arabic

  useEffect(() => {
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  const dir = language === 'ar' ? 'rtl' : 'ltr';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, dir }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = (): LanguageContextType => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};
