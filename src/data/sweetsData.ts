export interface SweetItem {
  id: string;
  index: number;
  title: string;
  tamilTitle: string;
  displayTitle: [string, string];
  subtitle: string;
  badge: string;
  eyebrow: string;
  language: 'ta' | 'en' | 'bilingual';
  fourLineStory: {
    line1: string; // What it is
    line2: string; // Texture & flavour
    line3: string; // Craft at Selva Sweets Thirukattupalli
    line4: string; // When it is enjoyed
    what?: string;
    texture?: string;
    craft?: string;
    enjoyment?: string;
  };
  overview: string;
  kitchenNote: string;
  ingredients: { name: string; benefit: string }[];
  highlights: string[];
  tasteProfile: {
    sweetness: string;
    texture: string;
    shelfLife: string;
    servingTemp: string;
  };
  customerReview: {
    author: string;
    location: string;
    comment: string;
  };
  image: string;
  accent: {
    primary: string; // hex
    light: string;
    border: string;
    badgeBg: string;
    badgeText: string;
    arcGradient: [string, string];
    glowColor: string;
  };
}

export const SWEETS_DATA: SweetItem[] = [
  // 1. TAMIL (1/2) — மண்பானை ரசகுல்லா
  {
    id: 'clay-pot-rasgulla-ta',
    index: 0,
    title: 'மண்பானை ரசகுல்லா',
    tamilTitle: 'மண்பானை ரசகுல்லா',
    displayTitle: ['மண்பானை', 'ரசகுல்லா'],
    subtitle: 'பஞ்சு போன்ற மென்மையான பால் ரசகுல்லா',
    badge: 'தூய பசும்பால் தயாரிப்பு',
    eyebrow: 'தினமும் காலையில் பிரஷ்ஷாக தயாராகிறது',
    language: 'ta',
    fourLineStory: {
      line1: 'பசுவின் பசும்பாலில் செய்த பஞ்சு போன்ற மென்மையான ரசகுல்லா உருண்டைகள்.',
      line2: 'நறுமண ஏலக்காய் கலந்த மிதமான சர்க்கரைப் பாகில் ஊறி நாவில் கரையும் சுவை.',
      line3: 'திருக்காட்டுப்பள்ளி செல்வா ஸ்வீட்ஸ் கைவண்ணத்தில் தினமும் மண்பானையில் தயாராகிறது.',
      line4: 'மதிய விருந்துக்குப் பின்னும் குடும்ப நிகழ்வுகளிலும் குளுமையாக ருசிக்க சிறந்தது.'
    },
    overview: 'டெல்டா பசும்பாலில் தினமும் புதிதாக தயாரிக்கப்படும் பாலாடைக்கட்டி (சன்னா) கொண்டு கைவண்ணத்தில் உருட்டப்பட்டு, மண்சட்டியில் குளிர வைக்கப்படும் பாரம்பரிய ரசகுல்லா.',
    kitchenNote: 'திருக்காட்டுப்பள்ளி செல்வா ஸ்வீட்ஸ் சமையலறையில் பாரம்பரிய மண்பானையில் இயற்கை மணத்துடன் பதப்படுத்தப்படுகிறது.',
    ingredients: [
      { name: 'பசும்பால் சன்னா (பாலாடைக்கட்டி)', benefit: 'பஞ்சு போன்ற மென்மையும் தூய பால் சத்தும் நிறைந்தது' },
      { name: 'பச்சை ஏலக்காய் இழை', benefit: 'இயற்கையான மணமும் இதமான நறுமணமும் தரும்' },
      { name: 'கரும்பு சர்க்கரைப் பாகு', benefit: 'மிதமான இனிப்புடன் எளிதில் செரிக்கும் பதம்' },
      { name: 'காஷ்மீர் குங்குமப்பூ', benefit: 'மங்கலான பொன்னிறமும் நளின நறுமணமும்' }
    ],
    highlights: [
      'செயற்கை நிறமிகள் மற்றும் எசன்ஸ் இல்லை',
      'மண்பானையில் இயற்கையாக குளிர வைக்கப்படுகிறது',
      'மிதமான இனிப்பு — திகட்டாத மென்சுவை',
      'நாவில் கரையும் மிருதுவான பதம்'
    ],
    tasteProfile: {
      sweetness: 'மிதமான இனிப்பு (3/5)',
      texture: 'மிருதுவான ஸ்பாஞ்ச் பதம்',
      shelfLife: '4 நாட்கள் (குளிர்பதனம்)',
      servingTemp: 'குளுமையாக பரிமாறவும்'
    },
    customerReview: {
      author: 'கே. சுந்தரம்',
      location: 'கல்லணை சாலை, திருக்காட்டுப்பள்ளி',
      comment: 'மண்பானையில் வைக்கப்பட்ட ரசகுல்லா மிகவும் மென்மையாகவும், குளிர்ச்சியாகவும் இருக்கிறது. உண்மையான கிராமத்து சுவை!'
    },
    image: '/images/clay-pot-filled-with-sweet-rasgulla-isolated-on-transparent-background-png.webp',
    accent: {
      primary: '#0284c7', // sky-600
      light: '#f0f9ff',
      border: '#bae6fd',
      badgeBg: 'bg-sky-50',
      badgeText: 'text-sky-700',
      arcGradient: ['#38bdf8', '#0284c7'],
      glowColor: 'rgba(56, 189, 248, 0.32)'
    }
  },

  // 2. TAMIL (2/2) — நெய் சோன் பப்டி
  {
    id: 'ghee-soan-papdi-ta',
    index: 1,
    title: 'நெய் சோன் பப்டி',
    tamilTitle: 'நெய் சோன் பப்டி',
    displayTitle: ['தூய நெய்', 'சோன் பப்டி'],
    subtitle: 'மெல்லிய இழை நயம் கொண்ட நெய் இனிப்பு',
    badge: '100% தூய பசும் நெய்',
    eyebrow: 'கையால் இழுத்து மடிக்கப்பட்ட இழை நயம்',
    language: 'ta',
    fourLineStory: {
      line1: 'வறுத்த கடலை மாவும் தூய பசும் நெய்யும் கொண்டு வடிக்கப்படும் பொன்னிற இனிப்பு.',
      line2: 'பிஸ்தா மற்றும் பாதாம் பருப்புகளுடன் மெல்லிய தங்க இழைகளாய் நாவில் கரையும் நயம்.',
      line3: 'பித்தளை பாத்திரங்களில் பாரம்பரிய முறைப்படி கைவண்ணத்தில் இழுத்து மடிக்கப்படுகிறது.',
      line4: 'பண்டிகை காலங்களுக்கும், குடும்ப கொண்டாட்டங்களுக்கும் அனைவருக்கும் பிடித்த இனிப்பு.'
    },
    overview: 'ஆயிரக்கணக்கான பொன்நிற மெல்லிய இழைகள் கொண்ட தென்னிந்திய கைவினை இனிப்பு. பசும் நெய்யின் மணமும் வறுத்த கடலை மாவின் நறுமணமும் பிஸ்தா பருப்புகளின் மொறுமொறுப்பும் இணையும் கலைப்படைப்பு.',
    kitchenNote: 'பித்தளை பாத்திரங்களில் நெய் ஊற்றி சூடேற்றி, பக்குவமாய் கைவண்ணத்தில் இழுத்து மடித்து நுண்ணிய இழைகளாக மாற்றப்படுகிறது.',
    ingredients: [
      { name: 'கிராமத்து பசும் நெய்', benefit: 'தங்க நிற பொலிவும் ஆழ்ந்த நெய் மணமும்' },
      { name: 'வறுத்த கடலை மாவு', benefit: 'மந்தமான தீயில் 45 நிமிடம் பதமாக வறுக்கப்பட்டது' },
      { name: 'ஈரானிய பிஸ்தா & பாதாம்', benefit: 'ஒவ்வொரு துண்டிலும் மொறுமொறுப்பான நட்ஸ்' },
      { name: 'கையால் தூவப்பட்ட ஏலக்காய்', benefit: 'இயற்கையான நறுமண மசாலா' }
    ],
    highlights: [
      'ஆயிரக்கணக்கான பஞ்சு போன்ற தங்க இழைகள்',
      'டால்டா அல்லது வனஸ்பதி துளியும் இல்லை',
      'நாவில் வைத்தவுடன் கரையும் இன்பம்',
      'பாரம்பரிய பித்தளை பாத்திர தயாரிப்பு'
    ],
    tasteProfile: {
      sweetness: 'பொன்னிற நெய் இனிப்பு (4/5)',
      texture: 'மெல்லிய இழை நயம்',
      shelfLife: '25 நாட்கள் (காற்று புகா டப்பா)',
      servingTemp: 'அறை வெப்பநிலை'
    },
    customerReview: {
      author: 'ரேவதி முருகேசன்',
      location: 'தெற்கு பஜார், திருக்காட்டுப்பள்ளி',
      comment: 'தொழிற்சாலை சோன்பப்டி போலன்றி, செல்வா ஸ்வீட்ஸ் சோன்பப்டியில் தூய நெய் மணம் அலாதியானது. ஒவ்வொரு இழையையும் ரசிக்கலாம்.'
    },
    image: '/images/delicious-homemade-soan-papadi-served-white-bowl-indian-sweet-snack-halwa-rustic-background-closeup-image-131634530.webp',
    accent: {
      primary: '#0369a1', // sky-700
      light: '#f8fafc',
      border: '#7dd3fc',
      badgeBg: 'bg-sky-100/70',
      badgeText: 'text-sky-800',
      arcGradient: ['#60a5fa', '#0284c7'],
      glowColor: 'rgba(96, 165, 250, 0.32)'
    }
  },

  // 3. ENGLISH (1/2) — Festive Sweet & Snack Platter
  {
    id: 'festive-sweet-snack-platter-en',
    index: 2,
    title: 'Festive Sweet & Snack Platter',
    tamilTitle: 'இனிப்பு & கார தட்டு',
    displayTitle: ['Festive Sweet &', 'Snack Platter'],
    subtitle: 'Traditional homemade sweets and crunchy savouries',
    badge: 'Sweet & Savoury Harmony',
    eyebrow: 'The Complete Celebration Box',
    language: 'en',
    fourLineStory: {
      line1: 'Traditional celebration assortment of homemade sweets and golden crunchy savouries.',
      line2: 'Harmonious balance of aromatic cumin, ribbon pakoda, thattai, and mild spices.',
      line3: 'Freshly fried twice daily in small kadai batches using cold-pressed groundnut oil.',
      line4: 'Ideal for weddings, family get-togethers, and festive tea-time sharing in Thirukattupalli.'
    },
    overview: 'The definitive tea-time and celebration companion. Features golden namakpare diamond ribbons, cumin ribbon pakoda, and crunchy thattai prepared using grandmother’s time-tested spice ratios.',
    kitchenNote: 'Balanced to perfection for family get-togethers in Thirukattupalli, freshly fried twice daily for signature snap and crunch.',
    ingredients: [
      { name: 'Stone-Ground Rice & Gram Flour', benefit: 'Milled locally for authentic crisp fracture' },
      { name: 'Roasted Cumin & Ajwain (Omam)', benefit: 'Aids gentle digestion with earthy warmth' },
      { name: 'Mild Red Chilli & Curry Leaf', benefit: 'Crisp aromatic zest and appetizing hue' },
      { name: 'Cold-Pressed Groundnut Oil', benefit: 'Clean golden fry with zero greasy residue' }
    ],
    highlights: [
      'Freshly fried twice daily for maximum snap and crunch',
      'Natural digestive spices (ajwain, hing, cumin)',
      'Sealed in moisture-proof aroma-lock packs',
      'Ideal companion for Tanjore filter coffee'
    ],
    tasteProfile: {
      sweetness: 'Savory & Mildly Spiced',
      texture: 'Super Crunchy & Crackling',
      shelfLife: '30 Days (Resealable Container)',
      servingTemp: 'Room temperature'
    },
    customerReview: {
      author: 'M. Senthil Kumar',
      location: 'Grand Anicut Road, Thirukattupalli',
      comment: 'Every Diwali and Pongal we order boxes for our relatives. The savouries are always crunchy without feeling oily, authentic village taste.'
    },
    image: '/images/traditional-indian-snack-foods-homemade-260nw-1898337658.webp',
    accent: {
      primary: '#1d4ed8', // blue-700
      light: '#eff6ff',
      border: '#bfdbfe',
      badgeBg: 'bg-blue-50',
      badgeText: 'text-blue-700',
      arcGradient: ['#38bdf8', '#1d4ed8'],
      glowColor: 'rgba(29, 78, 216, 0.28)'
    }
  },

  // 4. ENGLISH (2/2) — Thirukattupalli House Special
  {
    id: 'thirukattupalli-house-special-en',
    index: 3,
    title: 'Thirukattupalli House Special',
    tamilTitle: 'செல்வா ஸ்பெஷல் லட்டு',
    displayTitle: ['Thirukattupalli', 'House Special'],
    subtitle: 'Freshly made daily signature sweet in small batches',
    badge: 'Signature House Specialty',
    eyebrow: 'Thirukattupalli Town Pride',
    language: 'en',
    fourLineStory: {
      line1: 'Flagship golden motichoor delicacy crafted with tiny boondi pearls in pure cow ghee.',
      line2: 'Velvety pearls simmered in Madurai saffron syrup with temple pachai karpooram notes.',
      line3: 'Dropped through perforated brass sieves and warm-rolled with pan-roasted cashews.',
      line4: 'Cherished across delta towns for temple offerings, pooja ceremonies, and gifting.'
    },
    overview: 'Selva Sweets’ most celebrated master creation. Each radiant golden confection contains thousands of translucent boondi pearls bound with hot cardamom syrup, pan-roasted cashews, and sacred pachai karpooram.',
    kitchenNote: 'Flagship specialty of Selva Sweets, made by dropping batter into hot ghee and simmering with sacred temple aroma.',
    ingredients: [
      { name: 'Fine Micro Boondi Pearls', benefit: 'Extra-fine pearls for luxurious silky bite' },
      { name: 'Madurai Saffron Infused Nectar', benefit: 'Deep golden shimmer and lingering fragrance' },
      { name: 'Pan-Roasted Cashews & Magaz', benefit: 'Nutty surprise in every bite' },
      { name: 'Pachai Karpooram & Cardamom', benefit: 'Temple-style sacred aroma and purity' }
    ],
    highlights: [
      'Famous across Thanjavur & Trichy delta regions',
      'Melts in mouth with juicy boondi pearl bursts',
      'Packed in Selva Sweets signature gift box',
      'Perfect for temple offerings and VIP gifting'
    ],
    tasteProfile: {
      sweetness: 'Rich & Festive (4.5/5)',
      texture: 'Juicy, Velvety & Melt-in-Mouth',
      shelfLife: '10 Days (Keep cool)',
      servingTemp: 'Warm or room temperature'
    },
    customerReview: {
      author: 'Anandhi Rangarajan',
      location: 'Agraharam, Thirukattupalli',
      comment: 'Selva Sweets has that divine temple fragrance of pachai karpooram and pure ghee. No celebration at our home is complete without this!'
    },
    image: '/images/81GuMlpBu6L._AC_UF350,350_QL80_.jpg',
    accent: {
      primary: '#0e7490', // cyan-700
      light: '#ecfeff',
      border: '#a5f3fc',
      badgeBg: 'bg-cyan-50',
      badgeText: 'text-cyan-800',
      arcGradient: ['#38bdf8', '#0891b2'],
      glowColor: 'rgba(14, 116, 144, 0.32)'
    }
  },

  // 5. BILINGUAL (Tamil + English) — பாரம்பரிய இனிப்பு — Signature Sweet
  {
    id: 'artisanal-house-treat-bilingual',
    index: 4,
    title: 'பாரம்பரிய இனிப்பு — Signature Sweet',
    tamilTitle: 'பாரம்பரிய கை முறுக்கு',
    displayTitle: ['பாரம்பரிய இனிப்பு', 'Signature Sweet'],
    subtitle: 'Traditional South Indian Handcrafted Treat (கை முறுக்கு & சீவல்)',
    badge: 'Crisp Cauvery Craft • கிராமிய கைவண்ணம்',
    eyebrow: 'Traditional Wood-Fire Kadai Heritage',
    language: 'bilingual',
    fourLineStory: {
      line1: 'Authentic South Indian கை முறுக்கு hand-swirled into golden concentric spirals.',
      line2: 'Brittle ivory-gold snap with rich country cow butter (வெண்ணெய்) and sesame warmth.',
      line3: 'Wet-ground delta raw rice paste slow-fried over traditional wood-fire kadais.',
      line4: 'A timeless tea-time and festival companion — தலைமுறை காக்கும் கிராமிய சுவை.'
    },
    overview: 'A tribute to centuries of Kaveri delta culinary tradition. Concentric spirals made with wet-ground raw rice paste, roasted urad dal, white sesame seeds, and whipped country cow butter. Brittle, light, and deeply aromatic.',
    kitchenNote: 'கை முறுக்கு மாவு விறகு அடுப்பில் மெதுவான தீயில் வறுக்கப்பட்டு, வெளிர் பொன்னிறத்தில் உடையக்கூடிய பக்குவத்தில் சுடப்படுகிறது.',
    ingredients: [
      { name: 'Wet-Ground Delta Rice Paste (அரிசி மாவு)', benefit: 'Stone ground without heat to preserve starch snap' },
      { name: 'Slow-Roasted Urad Dal (வறுத்த உளுந்து)', benefit: 'Imparts distinct savory aroma and airy crunch' },
      { name: 'Country Cow Butter (நாட்டு பசும் வெண்ணெய்)', benefit: 'Delicate brittle fracture without hardness' },
      { name: 'White Sesame Seeds & Hing (எள்ளு & பெருங்காயம்)', benefit: 'Classic aromatic profile with comforting earthy notes' }
    ],
    highlights: [
      'Zero commercial additives or palm oils',
      'Artisanal concentric spirals crafted by master makers',
      'Never rock hard; light, fragile, and deeply flavorful',
      'Packed fresh daily in sealed moisture-barrier bags'
    ],
    tasteProfile: {
      sweetness: 'Buttery Savory Warmth',
      texture: 'Extremely Crispy, Brittle & Light',
      shelfLife: '35 Days (Airtight Storage)',
      servingTemp: 'Room temperature'
    },
    customerReview: {
      author: 'Dr. V. Natarajan',
      location: 'Near Shiva Temple, Thirukattupalli',
      comment: 'Authentic Kai Murukku made with pure butter! It doesn’t hurt your gums at all, just shatters like fine porcelain. Top tier delta quality.'
    },
    image: '/images/images.jpeg',
    accent: {
      primary: '#2563eb', // blue-600
      light: '#f0f9ff',
      border: '#bfdbfe',
      badgeBg: 'bg-blue-50',
      badgeText: 'text-blue-700',
      arcGradient: ['#60a5fa', '#2563eb'],
      glowColor: 'rgba(37, 99, 235, 0.32)'
    }
  }
];

export const SHOP_INFO = {
  name: 'Selva Sweets',
  tamilName: 'செல்வா ஸ்வீட்ஸ்',
  location: 'Thirukattupalli, Thanjavur District',
  phone: '9092347189',
  formattedPhone: '+91 90923 47189',
  whatsappUrl: (msg: string) => `https://wa.me/919092347189?text=${encodeURIComponent(msg)}`,
  address: 'Main Bazaar Road, Near Bus Stand, Thirukattupalli - 613104',
  hours: 'Open Daily: 7:00 AM – 9:30 PM',
  platterImage: '/images/Indian-desi-charcuterie-board-Piping-Pot-Curry_2.jpg',
  tagline: 'Authentic Cauvery Delta Confections • Fresh Batches Daily'
};
