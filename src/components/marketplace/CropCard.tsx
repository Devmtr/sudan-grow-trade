import { MapPin, Star, BadgeCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import type { Crop } from '@/data/sampleData';

interface CropCardProps {
  crop: Crop;
}

const CropCard = ({ crop }: CropCardProps) => {
  const { language, t } = useLanguage();

  const name = language === 'ar' ? crop.nameAr : crop.name;
  const region = language === 'ar' ? crop.regionAr : crop.region.replace('.', ' ');
  const sellerName = language === 'ar' ? crop.seller.nameAr : crop.seller.name;

  return (
    <div className="group bg-card rounded-xl border border-border overflow-hidden hover:shadow-card hover:border-primary/20 transition-all duration-300">
      {/* Image */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={crop.images[0]}
          alt={name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {/* Badges */}
        <div className="absolute top-3 start-3 flex flex-wrap gap-2">
          {crop.featured && (
            <span className="badge-featured">
              {t('crop.featured')}
            </span>
          )}
          {crop.seller.verified && (
            <span className="badge-verified">
              <BadgeCheck className="w-3 h-3" />
              {t('crop.verified')}
            </span>
          )}
        </div>
        {crop.negotiable && (
          <div className="absolute top-3 end-3">
            <Badge variant="secondary" className="text-xs">
              {t('crop.negotiable')}
            </Badge>
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-4">
        {/* Title & Price */}
        <div className="flex items-start justify-between gap-2 mb-2">
          <h3 className="font-semibold text-foreground line-clamp-1 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <div className="text-end shrink-0">
            <span className="font-bold text-primary">${crop.price}</span>
            <span className="text-xs text-muted-foreground">/{t('crop.perTon')}</span>
          </div>
        </div>

        {/* Location */}
        <div className="flex items-center gap-1 text-sm text-muted-foreground mb-3">
          <MapPin className="w-3.5 h-3.5" />
          <span className="capitalize">{region}</span>
        </div>

        {/* Seller */}
        <div className="flex items-center justify-between pt-3 border-t border-border">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-primary/10 flex items-center justify-center">
              <span className="text-xs font-semibold text-primary">
                {sellerName.charAt(0)}
              </span>
            </div>
            <div>
              <p className="text-xs font-medium text-foreground line-clamp-1">{sellerName}</p>
              <div className="flex items-center gap-1">
                <Star className="w-3 h-3 fill-secondary text-secondary" />
                <span className="text-xs text-muted-foreground">{crop.seller.rating}</span>
              </div>
            </div>
          </div>
          <Button asChild size="sm" variant="outline" className="h-8 text-xs">
            <Link to={`/crop/${crop.id}`}>
              {t('crop.viewDetails')}
            </Link>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default CropCard;
