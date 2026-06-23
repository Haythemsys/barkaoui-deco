// ─── Types ───────────────────────────────────────────────────────────────────
export type Category = 'peinture' | 'placo' | 'platre' | 'ferronnerie' | 'bricolage'

export type RoomType =
  | 'salon'
  | 'chambre'
  | 'cuisine'
  | 'salle_bain'
  | 'entree'
  | 'plafond'
  | 'exterieur'
  | 'commercial'

export interface CategoryMeta {
  key: Category
  ar: string
  fr: string
  descAr: string
  descFr: string
  coverImage: string
  accent: string
  icon: string
}

export interface RoomMeta {
  key: RoomType
  ar: string
  fr: string
}

export interface GalleryImage {
  file: string
  category: Category
  room: RoomType
  labelAr: string
  labelFr: string
  featured?: boolean
}

// ─── Service Categories ────────────────────────────────────────────────────────
export const CATEGORIES: CategoryMeta[] = [
  {
    key: 'peinture',
    ar: 'الدهان',
    fr: 'Peinture',
    descAr: 'دهان داخلي وخارجي احترافي — واجهات فخمة، جدران برخامية، تأثيرات زخرفية لا مثيل لها بخبرة 10 سنوات.',
    descFr: 'Peinture intérieure & extérieure — façades somptueuses, effets marbre et décoratifs haut de gamme.',
    coverImage: '/images/Messenger_creation_049ADC22-90CF-4B9D-AF51-570E3AC64234.jpeg',
    accent: '#A3B847',
    icon: '🎨',
  },
  {
    key: 'placo',
    ar: 'البلاكو بلاتر',
    fr: 'Placo / Placoplâtre',
    descAr: 'فوكس بلافون بلاكو بلاتر مع إضاءة LED — أسقف عصرية تحوّل كل فراغ إلى تحفة هندسية.',
    descFr: "Faux plafonds placo & LED — des plafonds modernes qui transforment chaque espace en chef-d'œuvre.",
    coverImage: '/images/Messenger_creation_03BFFC8A-B372-4EA9-946F-E8674F2A8163.jpeg',
    accent: '#C8A43A',
    icon: '💡',
  },
  {
    key: 'platre',
    ar: 'الجبس والديكور',
    fr: 'Plâtre Décoratif',
    descAr: 'جبس زخرفي فني — أسقف منحوتة، رسومات جدارية وتأثيرات ثلاثية الأبعاد بإبداع لا يُضاهى.',
    descFr: 'Plâtre décoratif & artistique — plafonds sculptés, fresques murales et effets 3D uniques.',
    coverImage: '/images/Messenger_creation_1491925551288526.jpeg',
    accent: '#A3B847',
    icon: '✨',
  },
  {
    key: 'ferronnerie',
    ar: 'الحدادة',
    fr: 'Ferronnerie',
    descAr: 'حدادة فنية وزخرفية راقية — أبواب، بوابات، شبابيك وعناصر معدنية تجمع بين المتانة والجمال.',
    descFr: 'Ferronnerie artistique — portails, portes, grilles et éléments décoratifs alliant solidité et élégance.',
    coverImage: '/images/Messenger_creation_E856D20E-DA54-4155-A2AA-F5A196AD94CB.jpeg',
    accent: '#C8A43A',
    icon: '⚒️',
  },
  {
    key: 'bricolage',
    ar: 'البريكولاج',
    fr: 'Bricolage',
    descAr: 'خدمات بريكولاج شاملة — صيانة، إصلاحات، تركيب وتحسينات للمنازل والمحلات التجارية.',
    descFr: 'Bricolage & maintenance — réparations, installations et améliorations pour maisons et commerces.',
    coverImage: '/images/Messenger_creation_508244974601923.jpeg',
    accent: '#A3B847',
    icon: '🔧',
  },
]

// ─── Room Types ────────────────────────────────────────────────────────────────
export const ROOMS: RoomMeta[] = [
  { key: 'salon',      ar: 'الصالون',          fr: 'Salon'           },
  { key: 'chambre',    ar: 'غرفة النوم',        fr: 'Chambre'         },
  { key: 'cuisine',    ar: 'المطبخ',            fr: 'Cuisine'         },
  { key: 'salle_bain', ar: 'الحمّام',           fr: 'Salle de bain'   },
  { key: 'entree',     ar: 'المدخل والممرات',   fr: 'Entrée & couloirs' },
  { key: 'plafond',    ar: 'السقف / إضاءة LED', fr: 'Plafond / LED'   },
  { key: 'exterieur',  ar: 'الواجهة / الخارجي', fr: 'Extérieur'       },
  { key: 'commercial', ar: 'محل تجاري',         fr: 'Commercial'      },
]

// ─── Gallery — 82 photos (36 originals + 46 new) ─────────────────────────────
export const GALLERY: GalleryImage[] = [

  // ── PEINTURE — Messenger originals (10) ─────────────────────────────────
  { file: 'Messenger_creation_049ADC22-90CF-4B9D-AF51-570E3AC64234.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'واجهة فيلا — دهان خارجي فاخر',       labelFr: 'Façade villa — peinture extérieure luxueuse',   featured: true },
  { file: 'Messenger_creation_3B86C9CE-27B7-49E9-8EB2-7CE86F682463.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'واجهة فيلا كلاسيكية راقية',           labelFr: 'Façade villa classique raffinée',               featured: true },
  { file: 'Messenger_creation_4B6EAA92-23AB-465C-BE84-E6631E56E718.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'واجهة منزل عصري',                     labelFr: 'Façade maison contemporaine' },
  { file: 'Messenger_creation_B523308D-0B34-4E8A-86D9-82FF3E033EFC.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'فيلا كاملة — واجهة بانورامية',        labelFr: 'Villa complète — façade panoramique',           featured: true },
  { file: 'Messenger_creation_937696CB-5392-4BF6-8943-48343CA8DDB0.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'فيلا عصرية — دهان خارجي مثالي',      labelFr: 'Villa moderne — peinture extérieure' },
  { file: 'Messenger_creation_A8B9465E-25A5-4A87-A470-BA14EAB25A8E.jpeg',  category: 'peinture', room: 'exterieur',  labelAr: 'دهان خارجي — تشطيب فاخر',            labelFr: 'Peinture extérieure — finition luxueuse' },
  { file: 'Messenger_creation_1791107657935563.jpeg',                        category: 'peinture', room: 'commercial', labelAr: 'تأثير رخامي — جدار مقهى',             labelFr: 'Effet marbre — mur café',                       featured: true },
  { file: 'Messenger_creation_651616830083231.jpeg',                         category: 'peinture', room: 'commercial', labelAr: 'تأثير رخامي — بار مقهى',              labelFr: 'Effet marbre — bar café',                       featured: true },
  { file: 'Messenger_creation_678557610592182.jpeg',                         category: 'peinture', room: 'salon',      labelAr: 'جدار رخامي — قاعة جلوس',             labelFr: 'Mur marbre — salon' },
  { file: 'Messenger_creation_723839038671699.jpeg',                         category: 'peinture', room: 'salon',      labelAr: 'ديكور رخامي — صالون فاخر',           labelFr: 'Décor marbre — salon luxueux' },

  // ── PEINTURE — new w-images (12) ────────────────────────────────────────
  { file: 'w01.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'واجهة مبنى — دهان خارجي',          labelFr: 'Façade immeuble — peinture extérieure',    featured: true },
  { file: 'w02.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'واجهة منزل — ألوان عصرية',         labelFr: 'Façade maison — palette moderne' },
  { file: 'w06.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'دهان خارجي — تشطيب ممتاز',         labelFr: 'Peinture extérieure — finition parfaite',  featured: true },
  { file: 'w09.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'واجهة فيلا — لون أنيق',            labelFr: 'Façade villa — teinte élégante' },
  { file: 'w19.jpg', category: 'peinture', room: 'salon',      labelAr: 'دهان داخلي — صالون',               labelFr: 'Peinture intérieure — salon' },
  { file: 'w20.jpg', category: 'peinture', room: 'salon',      labelAr: 'جدار مُلوَّن — تشطيب دقيق',        labelFr: 'Mur peint — finition soignée' },
  { file: 'w22.jpg', category: 'peinture', room: 'chambre',    labelAr: 'دهان غرفة نوم — ألوان هادئة',      labelFr: 'Peinture chambre — couleurs douces' },
  { file: 'w34.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'واجهة خارجية — إتقان وجودة',       labelFr: "Façade extérieure — précision et qualité" },
  { file: 'w35.jpg', category: 'peinture', room: 'commercial', labelAr: 'دهان محل تجاري — بروفيشونال',      labelFr: 'Peinture commerce — aspect professionnel' },
  { file: 'w45.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'دهان خارجي — منزل حديث',           labelFr: 'Peinture extérieure — maison moderne' },
  { file: 'w49.jpg', category: 'peinture', room: 'exterieur',  labelAr: 'واجهة بيت — ألوان دافئة',          labelFr: 'Façade maison — tonalités chaleureuses' },
  { file: 'w18.jpg', category: 'peinture', room: 'salon',      labelAr: 'دهان داخلي — تنسيق لوني',          labelFr: 'Peinture intérieure — harmonie des couleurs' },

  // ── PEINTURE — villa exteriors + new work photos ─────────────────────────
  { file: 'file_0000000054807243907f17d8efce26cd.png', category: 'peinture', room: 'exterieur', labelAr: 'فيلا عصرية — واجهة بانورامية مضيئة',       labelFr: 'Villa moderne — façade panoramique illuminée',      featured: true },
  { file: 'file_00000000164872439c97b8cca19a2bc9.png', category: 'peinture', room: 'exterieur', labelAr: 'فيلا عصرية — مدخل مضيء بإضاءة LED',        labelFr: 'Villa contemporaine — entrée illuminée LED',        featured: true },
  { file: 'file_000000003a7872438020cde2914cc205.png', category: 'peinture', room: 'exterieur', labelAr: 'فيلا عصرية — واجهة وموقف السيارات',         labelFr: 'Villa moderne — façade et garage',                  featured: true },
  { file: 'file_00000000152c7243a3e7695711539936.png', category: 'peinture', room: 'exterieur', labelAr: 'فيلا كلاسيكية — دهان خارجي راقٍ',           labelFr: 'Villa classique — peinture extérieure raffinée' },
  { file: '3331fa2fe542dd2f56772917c5f0aadc.jpg',      category: 'peinture', room: 'exterieur', labelAr: 'دهان واجهة — عمل ميداني احترافي',            labelFr: 'Peinture façade — travail professionnel sur chantier', featured: true },
  { file: '8cb6053c9f8b5288418310f3a42745b8.jpg',      category: 'peinture', room: 'exterieur', labelAr: 'فريق دهان — واجهة فيلا فاخرة',              labelFr: 'Équipe peinture — façade villa luxueuse',           featured: true },
  { file: 'f978c23f4ce3be07c655d5ee80e47f76.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان ممر — ألوان ترابية فاخرة',              labelFr: 'Peinture couloir — tons terreux luxueux',           featured: true },
  { file: 'e4f67de671e38c30bfaf2333776307fc.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان مدخل — ألوان محايدة مع لوحة جدارية',   labelFr: 'Peinture entrée — tons neutres & art mural',        featured: true },
  { file: '3980479693c969011322eb30e9c8ec03.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان داخلي — ممر عصري بإضاءة مدمجة',       labelFr: 'Peinture intérieure — couloir moderne avec spots' },
  { file: '52373515170ddf3ba12e0b3793885408.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان داخلي — ممر دافئ وأناقة',              labelFr: 'Peinture intérieure — couloir chaleureux élégant' },
  { file: 'ffbd91debec4ee003cf0efecd4ac46fc.jpg',      category: 'peinture', room: 'salon',     labelAr: 'دهان داخلي — جدار صالون أزرق',              labelFr: 'Peinture intérieure — mur salon bleu en cours' },
  { file: '4e159960c8a3852339d6e9df1926d6f7.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان مدخل — ألوان محايدة ناعمة',             labelFr: 'Peinture entrée — couleurs neutres douces' },
  { file: 'b773538772a8512cf3d7b94049925916.jpg',      category: 'peinture', room: 'entree',    labelAr: 'دهان ممر — تشطيب نظيف واحترافي',            labelFr: 'Peinture couloir — finition nette et professionnelle' },
  { file: '84bfe467c3eabd01385c0439e1778fc8.jpg',      category: 'peinture', room: 'salon',     labelAr: 'دهان داخلي — صالون فسيح تحت التشطيب',      labelFr: 'Peinture intérieure — grand salon en finition' },
  { file: '5c1e054a07af9432d4c74cc129c2484c.jpg',      category: 'peinture', room: 'chambre',   labelAr: 'دهان غرفة — تشطيب أبيض ناصع',              labelFr: 'Peinture chambre — finition blanc pur' },
  { file: '958d6c664ddd5758593544b6b0d1ab05.jpg',      category: 'peinture', room: 'chambre',   labelAr: 'دهان داخلي — جدار بلون راقٍ',               labelFr: 'Peinture intérieure — mur couleur élégante' },
  { file: '2ac2cb6a1e02d7b3d523651ee4659739.jpg',      category: 'peinture', room: 'salon',     labelAr: 'دهان داخلي — صالون منظم ومريح',             labelFr: 'Peinture intérieure — salon organisé et confortable' },
  { file: 'e304215d4811cc60954b155f4ac439be.jpg',      category: 'peinture', room: 'salon',     labelAr: 'دهان داخلي — صالون طبيعي وعصري',            labelFr: 'Peinture intérieure — salon naturel et moderne' },
  { file: '549a1fdf910de0375242829ba1633621.jpg',      category: 'peinture', room: 'plafond',   labelAr: 'دهان سقف — مساحة تجارية',                   labelFr: 'Peinture plafond — espace commercial' },

  // ── PLACO — Messenger originals (8) ─────────────────────────────────────
  { file: 'Messenger_creation_03BFFC8A-B372-4EA9-946F-E8674F2A8163.jpeg',  category: 'placo', room: 'salon',    labelAr: 'فوكس بلافون LED — غرفة معيشة',    labelFr: 'Faux plafond LED — salon',                  featured: true },
  { file: 'Messenger_creation_28161ABB-E2A9-4DB4-86E9-5DADA467528A.jpeg',  category: 'placo', room: 'entree',   labelAr: 'بلاكو بلاتر — ممر داخلي',         labelFr: 'Placo — couloir intérieur',                 featured: true },
  { file: 'Messenger_creation_5E1E3B44-E5B2-48AB-B7AA-58B8770BC005.jpeg',  category: 'placo', room: 'plafond',  labelAr: 'فوكس بلافون — نيش LED',            labelFr: 'Faux plafond — niche LED',                  featured: true },
  { file: 'Messenger_creation_7DF96238-75AE-474A-A558-0724C380AA87.jpeg',  category: 'placo', room: 'plafond',  labelAr: 'بلاكو هندسي — إضاءة مدمجة',       labelFr: 'Placo géométrique — éclairage intégré' },
  { file: 'Messenger_creation_9401941D-290A-4049-B1D5-86730AAEDA92.jpeg',  category: 'placo', room: 'cuisine',  labelAr: 'بلاكو مطبخ — تصميم عصري',         labelFr: 'Placo cuisine — design moderne' },
  { file: 'Messenger_creation_9AA9EEE0-5EDE-4F71-AE6B-C1DD699F0748.jpeg',  category: 'placo', room: 'plafond',  labelAr: 'فوكس بلافون — تشطيب نهائي',       labelFr: 'Faux plafond — finition soignée' },
  { file: 'Messenger_creation_D7545683-4040-45AC-8A45-7367CF63FDF8.jpeg',  category: 'placo', room: 'chambre',  labelAr: 'بلاكو هندسي — غرفة نوم',          labelFr: 'Placo géométrique — chambre à coucher' },
  { file: 'Messenger_creation_EB755D85-5D04-49A1-A99F-25928756B704.jpeg',  category: 'placo', room: 'plafond',  labelAr: 'فوكس بلافون حديث — LED',          labelFr: 'Faux plafond moderne — LED' },

  // ── PLACO — new w-images (10) ────────────────────────────────────────────
  { file: 'w03.jpg', category: 'placo', room: 'salon',   labelAr: 'سقف بلاكو — صالون واسع',              labelFr: 'Plafond placo — grand salon',              featured: true },
  { file: 'w07.jpg', category: 'placo', room: 'salon',   labelAr: 'فوكس بلافون LED — إضاءة محيطية',      labelFr: 'Faux plafond LED — éclairage ambiant',     featured: true },
  { file: 'w12.jpg', category: 'placo', room: 'chambre', labelAr: 'سقف بلاكو — غرفة نوم',                labelFr: 'Plafond placo — chambre à coucher' },
  { file: 'w13.jpg', category: 'placo', room: 'salon',   labelAr: 'بلاكو معلّق — إضاءة مدمجة',           labelFr: 'Placo suspendu — spots encastrés' },
  { file: 'w14.jpg', category: 'placo', room: 'salon',   labelAr: 'فوكس بلافون بمستويات — صالون',        labelFr: 'Faux plafond multi-niveaux — salon' },
  { file: 'w15.jpg', category: 'placo', room: 'plafond', labelAr: 'تفاصيل سقف بلاكو — تشطيب ممتاز',     labelFr: 'Détail plafond placo — finition parfaite' },
  { file: 'w16.jpg', category: 'placo', room: 'plafond', labelAr: 'بلاكو LED — أضواء دافئة',             labelFr: 'Placo LED — lumières chaleureuses' },
  { file: 'w23.jpg', category: 'placo', room: 'salon',   labelAr: 'سقف عصري — خطوط نظيفة',              labelFr: 'Plafond moderne — lignes épurées' },
  { file: 'w25.jpg', category: 'placo', room: 'plafond', labelAr: 'إضاءة LED — نيش بلاكو',              labelFr: 'Éclairage LED — niche placo' },
  { file: 'w27.jpg', category: 'placo', room: 'salon',   labelAr: 'فوكس بلافون فاخر — صالة كبيرة',      labelFr: 'Faux plafond luxueux — grande salle',      featured: true },

  // ── PLACO — new work photos ──────────────────────────────────────────────
  { file: '2f9bb26c104d07a877ee4018b496657a.jpg', category: 'placo', room: 'plafond',    labelAr: 'تركيب سقف بلاكو — مرحلة التمديدات',      labelFr: 'Pose placo plafond — phase câblage' },
  { file: '8775df1700ea9e161137d34b0c4a0383.jpg', category: 'placo', room: 'commercial', labelAr: 'فوكس بلافون تجاري — سبوتات مدمجة',        labelFr: 'Faux plafond commercial — spots encastrés' },
  { file: '2ae010b8e7160c9bf442a6000df06d8d.jpg', category: 'placo', room: 'salon',      labelAr: 'بلاكو صالون — مرحلة التركيب',              labelFr: 'Placo salon — phase de pose' },
  { file: '8339b095a4cc86ed9e22cf41df158496.jpg', category: 'placo', room: 'plafond',    labelAr: 'فوكس بلافون LED — مرحلة متقدمة',           labelFr: 'Faux plafond LED — phase avancée',          featured: true },
  { file: '942fbefb1bdb26fc5405fba32e3815d8.jpg', category: 'placo', room: 'salon',      labelAr: 'فوكس بلافون — صالون جاهز وراقٍ',           labelFr: 'Faux plafond — salon prêt et élégant',      featured: true },
  { file: 'a445423330dac9931704fe83ff801a84.jpg', category: 'placo', room: 'salon',      labelAr: 'بلاكو LED — جدار داكن وأناقة',              labelFr: 'Placo LED — mur sombre et élégance',        featured: true },
  { file: '3ceab1d0072249ddd5d43d0c77957dde.jpg', category: 'placo', room: 'plafond',    labelAr: 'فوكس بلافون مستطيل — إضاءة LED',           labelFr: 'Faux plafond rectangulaire — éclairage LED', featured: true },
  { file: '90951d2f93607285c0f71ddeebe69f91.jpg', category: 'placo', room: 'salon',      labelAr: 'بلاكو LED — صالون مكتمل الأناقة',           labelFr: 'Placo LED — salon aux finitions parfaites',  featured: true },

  // ── PLÂTRE — Messenger originals (8) ────────────────────────────────────
  { file: 'Messenger_creation_1491925551288526.jpeg',                        category: 'platre', room: 'commercial', labelAr: 'سقف مقهى — جبس زخرفي إبداعي',    labelFr: 'Plafond café — plâtre décoratif créatif',  featured: true },
  { file: 'Messenger_creation_492900442684770.jpeg',                         category: 'platre', room: 'plafond',    labelAr: 'دائرة زخرفية — إضاءة مركزية',    labelFr: 'Rosace décorative — éclairage central',    featured: true },
  { file: 'Messenger_creation_57704653-93C9-4084-8C02-59FB94C4A358.jpeg',  category: 'platre', room: 'plafond',    labelAr: 'سقف برخامي — تأثير فني',          labelFr: 'Plafond marbre — effet artistique',         featured: true },
  { file: 'Messenger_creation_48C242B2-4BAA-4433-9BA0-3F05587CFB44.jpeg',  category: 'platre', room: 'chambre',    labelAr: 'نيش جبسي — إضاءة LED',            labelFr: 'Niche en plâtre — éclairage LED',           featured: true },
  { file: 'Messenger_creation_BD39901C-872C-452E-9955-5614D3CD2B16.jpeg',  category: 'platre', room: 'entree',     labelAr: 'جبس ديكور — ممر فاخر',            labelFr: 'Plâtre déco — couloir luxueux' },
  { file: 'Messenger_creation_CB5D35B2-4471-44E9-94CF-CC4B93CF4094.jpeg',  category: 'platre', room: 'exterieur',  labelAr: 'واجهة حجرية — ديكور خارجي',      labelFr: 'Façade pierre — déco extérieure' },
  { file: 'Messenger_creation_DA70FFCB-3E5C-49EF-8B34-549007043212.jpeg',  category: 'platre', room: 'salon',      labelAr: 'جبس زخرفي — تفاصيل فنية',        labelFr: 'Plâtre décoratif — détails artistiques' },
  { file: 'Messenger_creation_D124656A-33CC-4926-82CF-BA3E5EE2AE29.jpeg',  category: 'platre', room: 'plafond',    labelAr: 'سقف فني — أسلوب كلاسيك حديث',    labelFr: 'Plafond artistique — style classique moderne' },

  // ── PLÂTRE — new w-images (8) ────────────────────────────────────────────
  { file: 'w05.jpg', category: 'platre', room: 'plafond', labelAr: 'سقف جبس — تصميم دائري',                labelFr: 'Plafond plâtre — design circulaire',       featured: true },
  { file: 'w08.jpg', category: 'platre', room: 'salon',   labelAr: 'جبس ديكور — جدار صالون',              labelFr: 'Plâtre décor — mur salon' },
  { file: 'w17.jpg', category: 'platre', room: 'salon',   labelAr: 'جبس فني — تزيين جداري',               labelFr: 'Plâtre artistique — décoration murale' },
  { file: 'w21.jpg', category: 'platre', room: 'salon',   labelAr: 'ديكور جبس — صالون رئيسي',             labelFr: 'Décor plâtre — salon principal' },
  { file: 'w33.jpg', category: 'platre', room: 'salon',   labelAr: 'جبس زخرفي راقي — حجم كبير',           labelFr: 'Plâtre décoratif haut de gamme',           featured: true },
  { file: 'w40.jpg', category: 'platre', room: 'salon',   labelAr: 'تزيين جبسي — تفاصيل دقيقة',           labelFr: 'Ornementation plâtre — détails fins' },
  { file: 'w41.jpg', category: 'platre', room: 'salon',   labelAr: 'جبس ديكور — نمط كلاسيكي',             labelFr: 'Plâtre décor — motif classique' },
  { file: 'w48.jpg', category: 'platre', room: 'plafond', labelAr: 'سقف جبس LED — إضاءة فاخرة',           labelFr: 'Plafond plâtre LED — éclairage luxueux',   featured: true },

  // ── FERRONNERIE — Messenger originals (5) ───────────────────────────────
  { file: 'Messenger_creation_DDC3668C-538E-40BA-A5A5-DCE0FB8D21F2.jpeg',  category: 'ferronnerie', room: 'exterieur',  labelAr: 'حدادة زخرفية — تشكيل فني',      labelFr: 'Ferronnerie décorative — formage artistique', featured: true },
  { file: 'Messenger_creation_E856D20E-DA54-4155-A2AA-F5A196AD94CB.jpeg',  category: 'ferronnerie', room: 'commercial', labelAr: 'أعمال معدنية — تشطيب فاخر',     labelFr: 'Travaux métalliques — finition luxueuse',     featured: true },
  { file: 'Messenger_creation_F1C5692E-C7A8-4B46-9B1E-A70EF1FCDF29.jpeg',  category: 'ferronnerie', room: 'exterieur',  labelAr: 'حدادة — عمل ميداني',            labelFr: 'Ferronnerie — réalisation sur chantier' },
  { file: 'Messenger_creation_FAFDE8BF-5FFC-452D-8E71-1249EF540328.png',   category: 'ferronnerie', room: 'commercial', labelAr: 'حدادة فنية — عمل احترافي',       labelFr: 'Ferronnerie artistique — travail professionnel' },
  { file: '048958bdbe6d710d67f27efbd158d83a.jpg',                            category: 'ferronnerie', room: 'exterieur',  labelAr: 'أعمال حديد — إتقان وجودة',      labelFr: 'Travaux de fer — précision et qualité' },

  // ── FERRONNERIE — new w-images (7) ──────────────────────────────────────
  { file: 'w10.jpg', category: 'ferronnerie', room: 'exterieur', labelAr: 'بوابة حديدية — حدادة راقية',      labelFr: 'Portail fer forgé — ferronnerie raffinée',  featured: true },
  { file: 'w11.jpg', category: 'ferronnerie', room: 'exterieur', labelAr: 'باب حديدي — تصميم زخرفي',        labelFr: 'Porte métallique — design décoratif' },
  { file: 'w24.jpg', category: 'ferronnerie', room: 'entree',    labelAr: 'حديد مدخل — شكل أنيق',           labelFr: 'Ferronnerie entrée — forme élégante' },
  { file: 'w28.jpg', category: 'ferronnerie', room: 'exterieur', labelAr: 'سياج حديدي — صناعة يدوية',       labelFr: 'Clôture métallique — fabrication artisanale' },
  { file: 'w29.jpg', category: 'ferronnerie', room: 'exterieur', labelAr: 'بوابة فنية — حدادة إبداعية',     labelFr: 'Portail artistique — ferronnerie créative' },
  { file: 'w37.jpg', category: 'ferronnerie', room: 'exterieur', labelAr: 'حديد زخرفي — واجهة',             labelFr: 'Métal décoratif — façade' },
  { file: 'w44.jpg', category: 'ferronnerie', room: 'entree',    labelAr: 'حدادة فنية — مدخل منزل',         labelFr: 'Ferronnerie artistique — entrée maison' },

  // ── BRICOLAGE — Messenger originals (5) ─────────────────────────────────
  { file: 'Messenger_creation_508244974601923.jpeg',                         category: 'bricolage', room: 'commercial', labelAr: 'ديكور مقهى — تهيئة شاملة',       labelFr: 'Déco café — aménagement complet',           featured: true },
  { file: '146445403fbbe728b07b3b19500848a3.jpg',                            category: 'bricolage', room: 'salon',      labelAr: 'بريكولاج — تحسينات داخلية',     labelFr: 'Bricolage — améliorations intérieures',     featured: true },
  { file: 'ec4c418ec3557185ece92009162a462b.jpg',                            category: 'bricolage', room: 'commercial', labelAr: 'صيانة وإصلاحات احترافية',        labelFr: 'Maintenance & réparations professionnelles' },
  { file: 'file_00000000987871f4826ef86274e4c868.png',                       category: 'bricolage', room: 'salon',      labelAr: 'خدمات بريكولاج — إنجازات متنوعة', labelFr: 'Services bricolage — réalisations diverses' },
  { file: 'Messenger_creation_B2F648EB-C068-4BF8-A5E7-9BD9FC05D707.jpeg',  category: 'bricolage', room: 'commercial', labelAr: 'بريكولاج — عمل يدوي محترف',      labelFr: 'Bricolage — travail manuel expert' },

  // ── BRICOLAGE — new w-images (9) ────────────────────────────────────────
  { file: 'w26.jpg', category: 'bricolage', room: 'commercial', labelAr: 'بريكولاج تجاري — تهيئة كاملة',  labelFr: 'Bricolage commercial — aménagement complet' },
  { file: 'w30.jpg', category: 'bricolage', room: 'cuisine',    labelAr: 'بريكولاج مطبخ — تركيب وصيانة',  labelFr: 'Bricolage cuisine — installation & entretien' },
  { file: 'w31.jpg', category: 'bricolage', room: 'salle_bain', labelAr: 'بريكولاج حمّام — إصلاح دقيق',   labelFr: 'Bricolage salle de bain — réparation fine' },
  { file: 'w32.jpg', category: 'bricolage', room: 'entree',     labelAr: 'بريكولاج ممر — تحسينات',        labelFr: 'Bricolage couloir — améliorations' },
  { file: 'w36.jpg', category: 'bricolage', room: 'salle_bain', labelAr: 'صيانة حمّام — خبرة وإتقان',     labelFr: 'Maintenance salle de bain — expertise' },
  { file: 'w38.jpg', category: 'bricolage', room: 'exterieur',  labelAr: 'بريكولاج خارجي — إصلاحات',     labelFr: 'Bricolage extérieur — réparations' },
  { file: 'w39.jpg', category: 'bricolage', room: 'commercial', labelAr: 'تهيئة محل تجاري — بريكولاج',   labelFr: 'Aménagement commerce — bricolage' },
  { file: 'w43.jpg', category: 'bricolage', room: 'commercial', labelAr: 'بريكولاج شامل — محل وجهازه',   labelFr: 'Bricolage complet — local & équipements' },
  { file: 'w04.jpg', category: 'bricolage', room: 'cuisine',    labelAr: 'تركيب مطبخ — دقة في العمل',     labelFr: 'Installation cuisine — précision artisanale' },

  // ── BRICOLAGE — new work photos ──────────────────────────────────────────
  { file: 'a479ef74b20af66825d11a5d5be9c6f4.jpg', category: 'bricolage', room: 'cuisine', labelAr: 'تهيئة مطبخ — سقف مع إضاءة مدمجة',    labelFr: 'Aménagement cuisine — plafond avec spots' },
  { file: '2c3250e123d9bf31e0143de7c7dca178.jpg', category: 'bricolage', room: 'salon',   labelAr: 'بريكولاج شامل — صالون كبير تحت الإنجاز', labelFr: 'Bricolage complet — grand salon en chantier' },
  { file: 'a63cfda83bf431064b63b221c5e4dc99.jpg', category: 'bricolage', room: 'cuisine', labelAr: 'تجديد مطبخ — دهان وتشطيب كامل',      labelFr: 'Rénovation cuisine — peinture et finition complète' },
  { file: '5a8536f905f17fefa9a500c28ee9539d.jpg', category: 'bricolage', room: 'cuisine', labelAr: 'تهيئة مطبخ — تركيب كامل',              labelFr: 'Aménagement cuisine — installation complète' },
  { file: '4e5b25a96e3ac1c8e9ea3e89024f97a3.jpg', category: 'bricolage', room: 'cuisine', labelAr: 'بريكولاج مطبخ — تركيب خزائن',         labelFr: 'Bricolage cuisine — installation des armoires' },
  { file: '5a5c284eb99796f38a35830faed68410.jpg', category: 'bricolage', room: 'chambre', labelAr: 'بريكولاج غرفة — تجديد شامل',           labelFr: 'Bricolage chambre — rénovation complète' },
]

// ─── Videos ───────────────────────────────────────────────────────────────────
export const VIDEOS = [
  {
    file: '880e4393-3083-45e4-80d4-8d927545bcb0.mp4',
    titleAr: 'عمل ميداني — مشروع دهان',
    titleFr: 'Chantier en cours — projet peinture',
    descAr: 'تغطية ميدانية لمشروع دهان واجهة منزل في منوبة',
    descFr: 'Reportage chantier — peinture de façade à Manouba',
    category: 'peinture' as Category,
    room: 'exterieur' as RoomType,
  },
  {
    file: 'Messenger_creation_65854D5D-0149-4C5C-AC34-3AB45BF47E4F.mp4',
    titleAr: 'إنجاز مميز — فوكس بلافون LED',
    titleFr: 'Réalisation — faux plafond LED',
    descAr: 'شاهد تركيب فوكس بلافون بلاكو بلاتر مع إضاءة LED خطوة بخطوة',
    descFr: 'Installation étape par étape — faux plafond placo & LED',
    category: 'placo' as Category,
    room: 'salon' as RoomType,
  },
  {
    file: 'Messenger_creation_77604003-8F80-4DA0-AC87-BEDA5F2C1312.mp4',
    titleAr: 'مشروع متكامل — ديكور شامل',
    titleFr: 'Projet complet — décoration intégrale',
    descAr: 'جولة كاملة في مشروع ديكور شامل يضم دهان وجبس وبلاكو',
    descFr: 'Visite complète — projet décoration incluant peinture, plâtre & placo',
    category: 'platre' as Category,
    room: 'salon' as RoomType,
  },
  {
    file: 'v4.mp4',
    titleAr: 'أعمال الحدادة — مشروع ميداني',
    titleFr: 'Ferronnerie sur chantier',
    descAr: 'عمل ميداني في مشروع حدادة زخرفية',
    descFr: 'Reportage travaux de ferronnerie décorative',
    category: 'ferronnerie' as Category,
    room: 'exterieur' as RoomType,
  },
  {
    file: '24ac7bf9-12c4-45bd-98c5-022d04af2d38.mp4',
    titleAr: 'ورشة عمل — تجديد فيلا كامل',
    titleFr: 'Chantier villa — rénovation complète',
    descAr: 'تغطية ميدانية لمشروع تجديد شامل لفيلا في منوبة',
    descFr: "Reportage chantier — rénovation intégrale d'une villa à Manouba",
    category: 'peinture' as Category,
    room: 'exterieur' as RoomType,
  },
]

// ─── Stats ────────────────────────────────────────────────────────────────────
export const STATS = [
  { value: '+10', labelAr: 'سنوات خبرة',   labelFr: "Ans d'expérience" },
  { value: '+200', labelAr: 'مشروع منجز',  labelFr: 'Projets réalisés'  },
  { value: '5',   labelAr: 'تخصصات',       labelFr: 'Spécialités'       },
  { value: '100%', labelAr: 'رضا العملاء', labelFr: 'Satisfaction client' },
]

// ─── Brands (typography only — no logos) ─────────────────────────────────────
export const BRANDS = [
  'Astral', 'Plasdecor', 'Mont-Blanc Déco', 'V33', 'Tollens',
  'Cromad', 'Chaux Saint-Astier', 'Weber', 'Knauf', 'Isoglass',
]

// ─── Contact ──────────────────────────────────────────────────────────────────
export const CONTACT = {
  phone: '+21626705410',
  phoneFmt: '+216 26 705 410',
  whatsapp: 'https://wa.me/21626705410',
  email: 'barkaouizied58@gmail.com',
  zoneAr: 'منوبة وكامل تراب الجمهورية التونسية',
  zoneFr: 'Manouba et tout le territoire tunisien',
}

// ─── Derived helpers ──────────────────────────────────────────────────────────
export const FEATURED = GALLERY.filter(img => img.featured).slice(0, 8)
