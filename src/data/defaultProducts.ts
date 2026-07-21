import { Product } from '../types';

// Let's define the Unsplash high-quality images for each category to rotate through
const IMAGES_BY_CATEGORY = {
  bags: [
    'https://images.unsplash.com/photo-1614975058789-41316d0e2e9c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1566150905458-1bf1fc15aae9?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1608248597279-f99d160bfcbc?auto=format&fit=crop&w=600&q=80',
  ],
  clothing: [
    'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1574164904299-3a102b110380?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1606744824163-985d376605aa?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1543087903-1ac2ec7aa8c5?auto=format&fit=crop&w=600&q=80',
  ],
  baby: [
    'https://images.unsplash.com/photo-1515488042361-404e9250afef?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1503919545889-aef636e10ad4?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1519689680058-324335c77eb2?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1471286174240-e4787cb5f5e4?auto=format&fit=crop&w=600&q=80',
  ],
  flowers: [
    'https://images.unsplash.com/photo-1599408162145-89073474320c?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1561181286-d3fee7d55364?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1545241047-6083a3684587?auto=format&fit=crop&w=600&q=80',
  ],
  toys: [
    'https://images.unsplash.com/photo-1611085583191-a3b1a1a89c3f?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1550258987-190a2d41a8ba?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1596461404969-9ae70f2830c1?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1531525645387-7f14be1bdbbd?auto=format&fit=crop&w=600&q=80',
    'https://images.unsplash.com/photo-1513151233558-d860c5398176?auto=format&fit=crop&w=600&q=80',
  ],
};

const COLORS = [
  { ar: 'وردي لطيف', en: 'Sweet Pink', code: 'PK' },
  { ar: 'أبيض لؤلؤي', en: 'Pearl White', code: 'WT' },
  { ar: 'خوخي دافئ', en: 'Warm Peach', code: 'PE' },
  { ar: 'كريمي كلاسيكي', en: 'Classic Cream', code: 'CR' },
  { ar: 'وردي مغبر', en: 'Dusty Rose', code: 'DR' },
  { ar: 'أبيض ناصع', en: 'Pure White', code: 'PW' },
];

const ITEM_TYPES_BY_CATEGORY = {
  bags: [
    { ar: 'حقيبة يد بوهيمية', en: 'Bohemian Handbag', basePrice: 450 },
    { ar: 'حقيبة كتف عصرية', en: 'Chic Shoulder Bag', basePrice: 380 },
    { ar: 'حقيبة ظهر للأطفال', en: 'Kids Mini Backpack', basePrice: 520 },
    { ar: 'محفظة نقود كروشيه وميدالية', en: 'Crochet Coin Purse', basePrice: 120 },
    { ar: 'حقيبة تسوق صديقة للبيئة', en: 'Eco-Friendly Tote Bag', basePrice: 320 },
    { ar: 'حقيبة هلالية مميزة', en: 'Half-Moon Statement Bag', basePrice: 480 },
  ],
  clothing: [
    { ar: 'كارديجان صيفي خفيف', en: 'Light Summer Cardigan', basePrice: 850 },
    { ar: 'شال شتوي دافئ وعريض', en: 'Warm Blanket Shawl', basePrice: 950 },
    { ar: 'بلوزة كروشيه كلاسيكية', en: 'Classic Crochet Top', basePrice: 650 },
    { ar: 'قبعة بيريه كروشيه فرنسية', en: 'French Crochet Beret', basePrice: 220 },
    { ar: 'وشاح صوف عريض وناعم', en: 'Super Soft Cozy Scarf', basePrice: 280 },
    { ar: 'قفازات بدون أصابع كلاسيكية', en: 'Classic Fingerless Gloves', basePrice: 150 },
  ],
  baby: [
    { ar: 'طقم لحديثي الولادة (حذاء وقبعة)', en: 'Newborn Gift Set (Shoes & Hat)', basePrice: 350 },
    { ar: 'فستان أطفال كروشيه أنيق', en: 'Elegant Baby Crochet Dress', basePrice: 490 },
    { ar: 'بطانية أطفال دافئة وناعمة', en: 'Super Soft Baby Blanket', basePrice: 750 },
    { ar: 'سلوبيت كروشيه مريح بالأزرار', en: 'Cozy Buttoned Baby Romper', basePrice: 580 },
    { ar: 'جوارب بيبى لؤلؤية لطيفة', en: 'Cute Pearl Baby Booties', basePrice: 120 },
    { ar: 'قبعة أطفال على شكل أرنوب', en: 'Bunny-Ears Baby Beanie', basePrice: 180 },
  ],
  flowers: [
    { ar: 'باقة ورود جوري ساحرة', en: 'Charming Rose Bouquet', basePrice: 390 },
    { ar: 'توليب كروشيه في أصيص صغير', en: 'Crochet Tulip in Mini Pot', basePrice: 150 },
    { ar: 'غصن لافندر فواح وبسيط', en: 'Minimalist Lavender Sprig', basePrice: 90 },
    { ar: 'باقة عباد الشمس المبهجة', en: 'Cheerful Sunflower Bouquet', basePrice: 420 },
    { ar: 'باقة زهور الأقحوان ربيعية', en: 'Spring Daisy Flower Pot', basePrice: 260 },
    { ar: 'باقة زنبق فريدة وهادئة', en: 'Serene Lily Arrangement', basePrice: 450 },
  ],
  toys: [
    { ar: 'دمية دب أميغورومي عملاقة', en: 'Giant Amigurumi Teddy Bear', basePrice: 480 },
    { ar: 'أرنب لطيف بأذنين طويلتين', en: 'Cute Bunny with Long Ears', basePrice: 320 },
    { ar: 'ميدالية أخطبوط تفاعلية ملونة', en: 'Interactive Octopus Keychain', basePrice: 80 },
    { ar: 'دمية ديناصور كروشي للأطفال', en: 'Crochet Dino Toy for Kids', basePrice: 340 },
    { ar: 'طوق شعر وردي كروشيه مطرز', en: 'Embroidered Pink Hairband', basePrice: 95 },
    { ar: 'مجموعة توك شعر كروشيه زهور', en: 'Floral Crochet Hair Clip Set', basePrice: 75 },
  ],
};

const STATEMENTS = {
  bags: {
    ar: 'مصممة يدوياً بدقة فائقة من خيوط عالية الجودة لتناسب استخدامك اليومي أو مناسباتك الخاصة. تتميز بمتانة مذهلة ومساحة كافية لحفظ مستلزماتك الأنيقة مع بطانة داخلية ناعمة وقفل آمن.',
    en: 'Meticulously handcrafted using high-quality yarn to perfectly suit your daily style or special occasions. Features outstanding durability, ample space for your essentials, soft lining, and a secure lock.',
  },
  clothing: {
    ar: 'قطعة ملابس فريدة ومصنوعة بشغف كبير من خيوط قطنية أو صوفية ممتازة وصديقة للبشرة. توفر دفئاً ممتازاً في الشتاء وتهوية مريحة في الصيف مع نمط حياكة عصري يمنحك مظهراً جذاباً.',
    en: 'A unique piece made with love from premium, skin-friendly cotton or wool yarn. Offers perfect winter warmth or breezy summer comfort with a contemporary stitch design that ensures an elegant look.',
  },
  baby: {
    ar: 'ناعمة للغاية ومريحة ومصممة خصيصاً لبشرة طفلك الحساسة بمواد طبيعية 100%. خالية من مسببات الحساسية لضمان راحة طفلك ودفئه طوال اليوم بشكل رائع وجذاب ومثالية كهدية فريدة للاستقبال.',
    en: 'Incredibly soft and lightweight, customized for delicate baby skin using 100% natural and hypoallergenic fibers. Keeps your baby warm and safe with a highly adorable look. Perfect for baby shower gifts.',
  },
  flowers: {
    ar: 'ورود كروشيه دائمة لا تذبل أبداً لتزيين غرفتك أو تقديمها كهدية مبهجة تعبر عن الحب والاهتمام. مصنوعة بدقة تحاكي التفاصيل الطبيعية للزهور بألوان متناسقة تضفي بهجة فورية للمكان.',
    en: 'Everlasting crochet flowers that never wither, designed to brighten your living space or to be gifted as an expression of love and care. Captures realistic details with harmonious color palettes.',
  },
  toys: {
    ar: 'ألعاب وإكسسوارات كروشيه رائعة مصنوعة يدوياً بحشو قطني آمن وغير ضار وصديق للبيئة. تتميز بأشكال كرتونية لطيفة للغاية وهدايا رائعة لجميع الأعمار بجودة عالية وتقفيل ممتاز.',
    en: 'Delightful crochet amigurumi toys and accessories filled with premium hypoallergenic cotton. Featuring highly cute characters, safe for babies and toddlers, and crafted to last with premium stitching.',
  },
};

// Generates 30 unique products for a single category
function generateCategoryProducts(category: 'bags' | 'clothing' | 'baby' | 'flowers' | 'toys'): Product[] {
  const items = ITEM_TYPES_BY_CATEGORY[category];
  const statement = STATEMENTS[category];
  const images = IMAGES_BY_CATEGORY[category];
  const products: Product[] = [];

  for (let i = 1; i <= 30; i++) {
    const itemTemplate = items[(i - 1) % items.length];
    const colorTemplate = COLORS[(i - 1) % COLORS.length];
    const image = images[(i - 1) % images.length];

    const isNew = i <= 3; // First 3 are marked as new
    const id = `${category}-${i}`;
    const code = `CR-${category.substring(0, 2).toUpperCase()}-${100 + i}${colorTemplate.code}`;
    
    // Add variations to prices and names to make them diverse
    const priceAdjustment = ((i * 17) % 5) * 15 - 15; // deterministic variation
    const price = Math.max(itemTemplate.basePrice + priceAdjustment, 45);

    // Variation names
    const suffixAr = i > 6 ? ` - موديل ${i}` : '';
    const suffixEn = i > 6 ? ` - Model ${i}` : '';

    const nameAr = `${itemTemplate.ar} (${colorTemplate.ar})${suffixAr}`;
    const nameEn = `${colorTemplate.en} ${itemTemplate.en}${suffixEn}`;

    const descriptionAr = `منتج يدوي مميز: ${nameAr}. ${statement.ar} الخامات: خيوط قطنية وصوفية تركية فاخرة. الأبعاد وتفاصيل الألوان قابلة للتخصيص الكامل حسب رغبتك عند الطلب.`;
    const descriptionEn = `Exclusive handmade product: ${nameEn}. ${statement.en} Materials: Premium Turkish cotton & wool blends. Dimensions and custom colors are fully customizable upon request.`;

    products.push({
      id,
      nameAr,
      nameEn,
      descriptionAr,
      descriptionEn,
      price,
      category,
      image,
      code,
      isNew,
      createdAt: new Date(Date.now() - i * 86400000).toISOString(), // older dates for older models
    });
  }

  return products;
}

// Generate the complete initial set of 150 products (30 for each category)
export function generateDefaultProducts(): Product[] {
  return [
    ...generateCategoryProducts('bags'),
    ...generateCategoryProducts('clothing'),
    ...generateCategoryProducts('baby'),
    ...generateCategoryProducts('flowers'),
    ...generateCategoryProducts('toys'),
  ];
}
