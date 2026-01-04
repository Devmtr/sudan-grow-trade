import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, ChevronDown } from 'lucide-react';
import { useLanguage } from '@/contexts/LanguageContext';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import CropCard from '@/components/marketplace/CropCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { sampleCrops, categories, regions } from '@/data/sampleData';

const Marketplace = () => {
  const { t, language } = useLanguage();
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedRegion, setSelectedRegion] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');

  const filteredCrops = useMemo(() => {
    let result = [...sampleCrops];

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (crop) =>
          crop.name.toLowerCase().includes(query) ||
          crop.nameAr.includes(query) ||
          crop.seller.name.toLowerCase().includes(query) ||
          crop.seller.nameAr.includes(query)
      );
    }

    // Category filter
    if (selectedCategory !== 'all') {
      result = result.filter((crop) => crop.category === selectedCategory);
    }

    // Region filter
    if (selectedRegion !== 'all') {
      result = result.filter((crop) => crop.region === selectedRegion);
    }

    // Sorting
    switch (sortBy) {
      case 'price.low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price.high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'recent':
      default:
        result.sort(
          (a, b) =>
            new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
        );
        break;
    }

    return result;
  }, [searchQuery, selectedCategory, selectedRegion, sortBy]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 bg-muted/30">
        {/* Header */}
        <div className="bg-primary py-12 lg:py-16">
          <div className="section-container">
            <h1 className="text-3xl sm:text-4xl font-bold text-primary-foreground mb-3">
              {t('marketplace.title')}
            </h1>
            <p className="text-lg text-primary-foreground/80">
              {t('marketplace.subtitle')}
            </p>
          </div>
        </div>

        {/* Filters Bar */}
        <div className="sticky top-16 lg:top-20 z-40 bg-card border-b border-border shadow-soft">
          <div className="section-container py-4">
            <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-4">
              {/* Search */}
              <div className="relative flex-1 max-w-md">
                <Search className="absolute start-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  type="search"
                  placeholder={t('marketplace.search')}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="ps-10"
                />
              </div>

              {/* Filters */}
              <div className="flex flex-wrap items-center gap-3">
                {/* Category */}
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder={t('marketplace.filter.category')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('marketplace.filter.all')}</SelectItem>
                    {categories.map((cat) => (
                      <SelectItem key={cat.id} value={cat.id}>
                        {language === 'ar' ? cat.labelAr : cat.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Region */}
                <Select value={selectedRegion} onValueChange={setSelectedRegion}>
                  <SelectTrigger className="w-[160px]">
                    <SelectValue placeholder={t('marketplace.filter.region')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">{t('marketplace.filter.all')}</SelectItem>
                    {regions.map((region) => (
                      <SelectItem key={region.id} value={region.id}>
                        {language === 'ar' ? region.labelAr : region.labelEn}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                {/* Sort */}
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder={t('marketplace.sort')} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">{t('marketplace.sort.recent')}</SelectItem>
                    <SelectItem value="price.low">{t('marketplace.sort.price.low')}</SelectItem>
                    <SelectItem value="price.high">{t('marketplace.sort.price.high')}</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        {/* Results */}
        <div className="section-container py-8 lg:py-12">
          {/* Results count */}
          <div className="flex items-center justify-between mb-6">
            <p className="text-sm text-muted-foreground">
              {language === 'ar' 
                ? `${filteredCrops.length} نتيجة`
                : `${filteredCrops.length} results`}
            </p>
          </div>

          {/* Grid */}
          {filteredCrops.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredCrops.map((crop, index) => (
                <div
                  key={crop.id}
                  className="animate-fade-in"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <CropCard crop={crop} />
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-16">
              <p className="text-lg text-muted-foreground">
                {language === 'ar' 
                  ? 'لا توجد نتائج مطابقة لبحثك'
                  : 'No results match your search'}
              </p>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Marketplace;
