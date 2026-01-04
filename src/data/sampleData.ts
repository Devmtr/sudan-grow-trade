export interface Crop {
  id: string;
  name: string;
  nameAr: string;
  category: string;
  price: number;
  priceUnit: 'ton' | 'kg' | 'bag';
  quantity: number;
  quantityUnit: 'tons' | 'kg' | 'bags';
  region: string;
  regionAr: string;
  description: string;
  descriptionAr: string;
  images: string[];
  seller: {
    id: string;
    name: string;
    nameAr: string;
    verified: boolean;
    rating: number;
  };
  negotiable: boolean;
  featured: boolean;
  createdAt: string;
}

export const sampleCrops: Crop[] = [
  {
    id: '1',
    name: 'Sorghum (Dura)',
    nameAr: 'ذرة رفيعة (دورة)',
    category: 'cereals',
    price: 450,
    priceUnit: 'ton',
    quantity: 500,
    quantityUnit: 'tons',
    region: 'gedaref',
    regionAr: 'القضارف',
    description: 'High-quality white sorghum from the fertile lands of Gedaref. Suitable for human consumption and animal feed.',
    descriptionAr: 'ذرة رفيعة بيضاء عالية الجودة من أراضي القضارف الخصبة. مناسبة للاستهلاك البشري وعلف الحيوانات.',
    images: ['https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=600&h=400&fit=crop'],
    seller: {
      id: 's1',
      name: 'Al-Gezira Farms',
      nameAr: 'مزارع الجزيرة',
      verified: true,
      rating: 4.8,
    },
    negotiable: true,
    featured: true,
    createdAt: '2024-01-10',
  },
  {
    id: '2',
    name: 'Sesame Seeds',
    nameAr: 'بذور السمسم',
    category: 'oilseeds',
    price: 1200,
    priceUnit: 'ton',
    quantity: 200,
    quantityUnit: 'tons',
    region: 'kassala',
    regionAr: 'كسلا',
    description: 'Premium white sesame seeds, cleaned and ready for export. High oil content.',
    descriptionAr: 'بذور سمسم أبيض ممتازة، منظفة وجاهزة للتصدير. نسبة زيت عالية.',
    images: ['https://images.unsplash.com/photo-1515706886582-54c73c5eaf41?w=600&h=400&fit=crop'],
    seller: {
      id: 's2',
      name: 'Kassala Trading Co.',
      nameAr: 'شركة كسلا للتجارة',
      verified: true,
      rating: 4.9,
    },
    negotiable: true,
    featured: true,
    createdAt: '2024-01-08',
  },
  {
    id: '3',
    name: 'Groundnuts (Peanuts)',
    nameAr: 'الفول السوداني',
    category: 'oilseeds',
    price: 950,
    priceUnit: 'ton',
    quantity: 150,
    quantityUnit: 'tons',
    region: 'white.nile',
    regionAr: 'النيل الأبيض',
    description: 'Fresh groundnuts from White Nile state. Excellent for oil extraction and direct consumption.',
    descriptionAr: 'فول سوداني طازج من ولاية النيل الأبيض. ممتاز لاستخراج الزيت والاستهلاك المباشر.',
    images: ['https://images.unsplash.com/photo-1543257580-7269da773bf5?w=600&h=400&fit=crop'],
    seller: {
      id: 's3',
      name: 'White Nile Agri',
      nameAr: 'النيل الأبيض الزراعية',
      verified: true,
      rating: 4.7,
    },
    negotiable: false,
    featured: true,
    createdAt: '2024-01-05',
  },
  {
    id: '4',
    name: 'Gum Arabic',
    nameAr: 'الصمغ العربي',
    category: 'spices',
    price: 2800,
    priceUnit: 'ton',
    quantity: 50,
    quantityUnit: 'tons',
    region: 'darfur',
    regionAr: 'دارفور',
    description: 'Premium grade Gum Arabic (Hashab). Natural and organic, ready for industrial use.',
    descriptionAr: 'صمغ عربي (هشاب) من الدرجة الممتازة. طبيعي وعضوي، جاهز للاستخدام الصناعي.',
    images: ['https://images.unsplash.com/photo-1599940824399-b87987ceb72a?w=600&h=400&fit=crop'],
    seller: {
      id: 's4',
      name: 'Kordofan Gums Ltd.',
      nameAr: 'صمغ كردفان المحدودة',
      verified: true,
      rating: 4.9,
    },
    negotiable: true,
    featured: true,
    createdAt: '2024-01-12',
  },
  {
    id: '5',
    name: 'Hibiscus (Karkade)',
    nameAr: 'الكركديه',
    category: 'spices',
    price: 1500,
    priceUnit: 'ton',
    quantity: 80,
    quantityUnit: 'tons',
    region: 'kassala',
    regionAr: 'كسلا',
    description: 'Premium dried hibiscus flowers. Deep red color, perfect for beverages and food industry.',
    descriptionAr: 'زهور كركديه مجففة ممتازة. لون أحمر داكن، مثالية للمشروبات والصناعات الغذائية.',
    images: ['https://images.unsplash.com/photo-1597848212624-a19eb35e2651?w=600&h=400&fit=crop'],
    seller: {
      id: 's2',
      name: 'Kassala Trading Co.',
      nameAr: 'شركة كسلا للتجارة',
      verified: true,
      rating: 4.9,
    },
    negotiable: true,
    featured: false,
    createdAt: '2024-01-03',
  },
  {
    id: '6',
    name: 'Millet',
    nameAr: 'الدخن',
    category: 'cereals',
    price: 380,
    priceUnit: 'ton',
    quantity: 300,
    quantityUnit: 'tons',
    region: 'northern',
    regionAr: 'الشمالية',
    description: 'Traditional Sudanese millet. High nutritional value, suitable for flour and animal feed.',
    descriptionAr: 'دخن سوداني تقليدي. قيمة غذائية عالية، مناسب للطحين وعلف الحيوانات.',
    images: ['https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=600&h=400&fit=crop'],
    seller: {
      id: 's5',
      name: 'Northern Grains',
      nameAr: 'حبوب الشمالية',
      verified: false,
      rating: 4.5,
    },
    negotiable: true,
    featured: false,
    createdAt: '2024-01-01',
  },
  {
    id: '7',
    name: 'Cotton',
    nameAr: 'القطن',
    category: 'oilseeds',
    price: 1100,
    priceUnit: 'ton',
    quantity: 400,
    quantityUnit: 'tons',
    region: 'gezira',
    regionAr: 'الجزيرة',
    description: 'Long-staple cotton from the famous Gezira Scheme. Premium quality for textile industry.',
    descriptionAr: 'قطن طويل التيلة من مشروع الجزيرة الشهير. جودة ممتازة لصناعة النسيج.',
    images: ['https://images.unsplash.com/photo-1605000797499-95a51c5269ae?w=600&h=400&fit=crop'],
    seller: {
      id: 's1',
      name: 'Al-Gezira Farms',
      nameAr: 'مزارع الجزيرة',
      verified: true,
      rating: 4.8,
    },
    negotiable: false,
    featured: false,
    createdAt: '2024-01-09',
  },
  {
    id: '8',
    name: 'Watermelon Seeds',
    nameAr: 'بذور البطيخ',
    category: 'oilseeds',
    price: 2200,
    priceUnit: 'ton',
    quantity: 30,
    quantityUnit: 'tons',
    region: 'khartoum',
    regionAr: 'الخرطوم',
    description: 'Premium watermelon seeds for snacking and oil extraction. Popular in Middle Eastern markets.',
    descriptionAr: 'بذور بطيخ ممتازة للتسالي واستخراج الزيت. مطلوبة في أسواق الشرق الأوسط.',
    images: ['https://images.unsplash.com/photo-1587049352846-4a222e784d38?w=600&h=400&fit=crop'],
    seller: {
      id: 's6',
      name: 'Khartoum Exports',
      nameAr: 'صادرات الخرطوم',
      verified: true,
      rating: 4.6,
    },
    negotiable: true,
    featured: false,
    createdAt: '2024-01-11',
  },
];

export const categories = [
  { id: 'cereals', labelEn: 'Cereals & Grains', labelAr: 'الحبوب' },
  { id: 'oilseeds', labelEn: 'Oilseeds', labelAr: 'البذور الزيتية' },
  { id: 'pulses', labelEn: 'Pulses & Legumes', labelAr: 'البقوليات' },
  { id: 'vegetables', labelEn: 'Vegetables', labelAr: 'الخضروات' },
  { id: 'fruits', labelEn: 'Fruits', labelAr: 'الفواكه' },
  { id: 'spices', labelEn: 'Spices & Herbs', labelAr: 'التوابل والأعشاب' },
];

export const regions = [
  { id: 'khartoum', labelEn: 'Khartoum', labelAr: 'الخرطوم' },
  { id: 'gezira', labelEn: 'Gezira', labelAr: 'الجزيرة' },
  { id: 'kassala', labelEn: 'Kassala', labelAr: 'كسلا' },
  { id: 'gedaref', labelEn: 'Gedaref', labelAr: 'القضارف' },
  { id: 'white.nile', labelEn: 'White Nile', labelAr: 'النيل الأبيض' },
  { id: 'blue.nile', labelEn: 'Blue Nile', labelAr: 'النيل الأزرق' },
  { id: 'northern', labelEn: 'Northern', labelAr: 'الشمالية' },
  { id: 'darfur', labelEn: 'Darfur', labelAr: 'دارفور' },
];
