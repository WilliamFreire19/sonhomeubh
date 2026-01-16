import { Product, Category } from './types';

export const WHATSAPP_NUMBER = '5531988326783';

export const CAKE_DOUGHS = [
  'Baunilha',
  'Chocolate',
  'Churros',
  'Red Velvet' // Triggers special logic
];

export const CAKE_FILLINGS = [
  'Abacaxi com coco',
  'Alpino',
  'Bis branco bis preto',
  'Brigadeiro',
  'Brigadeiro com caramelo salgado',
  'Brigadeiro com morango',
  'Coco queimado',
  'Café com castanha',
  'Doce de leite',
  'Damasco ao creme',
  'Doce de leite com ameixa',
  'Doce de leite com coco',
  'Doce de leite com nozes',
  'Floresta negra',
  'Ninho',
  'Ninho com morango',
  'Ninho com nutella',
  'Limão siciliano',
  'Limão siciliano com brigadeiro e nutella',
  'Oreo',
  'Nozes',
  'Pistache com nutella',
  'Prestígio',
  'Paçoca',
  'Ovomaltine',
  'Mousse de maracujá',
  'Twix (2 recheios)',
  'Castanha',
  'Pistache com morango',
  'Cream Cheese com Ninho e Geleia de Frutas Vermelhas' // Specific for Red Velvet
];

export const TRADITIONAL_SWEETS_LIST = [
  'Abacaxi c/ coco', 'Beijo de mulata', 'Beijinho (laka/ameixa)', 
  'Brigadeiro Tradicional', 'Brigadeiro Miçanga', 'Brigadeiro Coco', 'Brigadeiro Paçoca', 'Brigadeiro Oreo', 'Brigadeiro Ovomaltine',
  'Canudinho (Doce de leite/Ovomaltine)', 'Cajuzinho', 
  'Cocada Branca', 'Cocada Maracujá', 'Cocada Damasco', 'Cocada Limão', 'Cocada Nozes',
  'Doce de abóbora c/ coco', 'Coco queimado', 'Churros', 'Milho verde', 'Ele e ela', 'Limãozinho', 
  'Limão Siciliano c/ suspiro', 'Moranguinho', 
  'Ninho Puro', 'Ninho Nutella', 'Ninho Doce de leite',
  'Olho de sogra', 'Ouriço', 
  'Palha Italiana Tradicional', 'Palha Italiana Limão', 'Palha Italiana Leite Ninho', 'Palha Italiana Oreo', 'Palha Italiana Doce de Leite', 'Palha Italiana Morango',
  'Pé de moleque', 'Pé de moça'
];

export const CATEGORIES: Category[] = [
  'Todos',
  'Bolos',
  'Kits Festa',
  'Doces Tradicionais',
  'Doces Finos',
  'Doces Caramelados & Brullé',
  'Doces Etílicos',
  'Bombons Tradicionais',
  'Bombons Especiais',
  'Bombons Abertos',
  'Balas de Brigadeiro Gourmet',
  'Suspiros',
  'Lembrancinhas',
  'Personalizados',
  'Tortas',
  'Bem-Casados'
];

export const PRODUCTS: Product[] = [
  // --- BOLOS ---
  {
    id: 'bolo-15',
    name: 'Bolo 15cm',
    description: 'Serve 10-15 pessoas. Personalize massa e recheio.',
    price: 220.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+15cm'
  },
  {
    id: 'bolo-17',
    name: 'Bolo 17cm',
    description: 'Serve 15-20 pessoas. Personalize massa e recheio.',
    price: 250.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+17cm'
  },
  {
    id: 'bolo-20',
    name: 'Bolo 20cm',
    description: 'Serve 25-30 pessoas. Personalize massa e recheio.',
    price: 280.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+20cm'
  },
  {
    id: 'bolo-25',
    name: 'Bolo 25cm',
    description: 'Serve 35-40 pessoas. Personalize massa e recheio.',
    price: 390.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+25cm'
  },
  
  // --- KITS FESTA (8 Variações) ---
  // Rules: kitTotalSweets (exact sum), kitMaxFlavors (max distinct selections)
  {
    id: 'kit-6-8',
    name: 'Kit 6-8 Pessoas',
    description: 'Inclui Bolo + 20 Doces.',
    price: 195.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 20 doces | Máx 1 sabor.',
    kitTotalSweets: 20,
    kitMaxFlavors: 1,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+6-8+Pessoas'
  },
  {
    id: 'kit-10-15-a',
    name: 'Kit 10-15 Pessoas (25 Doces)',
    description: 'Inclui Bolo + 25 Doces.',
    price: 260.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 25 doces | Máx 1 sabor.',
    kitTotalSweets: 25,
    kitMaxFlavors: 1,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+10-15+Pessoas'
  },
  {
    id: 'kit-10-15-b',
    name: 'Kit 10-15 Pessoas (50 Doces)',
    description: 'Inclui Bolo + 50 Doces.',
    price: 300.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 50 doces | Máx 2 sabores.',
    kitTotalSweets: 50,
    kitMaxFlavors: 2,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+10-15+Plus'
  },
  {
    id: 'kit-10-15-c',
    name: 'Kit 10-15 Pessoas (100 Doces)',
    description: 'Inclui Bolo + 100 Doces.',
    price: 340.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 100 doces | Máx 4 sabores.',
    kitTotalSweets: 100,
    kitMaxFlavors: 4,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+10-15+Super'
  },
  {
    id: 'kit-15-20-a',
    name: 'Kit 15-20 Pessoas (25 Doces)',
    description: 'Inclui Bolo + 25 Doces.',
    price: 290.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 25 doces | Máx 1 sabor.',
    kitTotalSweets: 25,
    kitMaxFlavors: 1,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+15-20+Pessoas'
  },
  {
    id: 'kit-15-20-b',
    name: 'Kit 15-20 Pessoas (50 Doces)',
    description: 'Inclui Bolo + 50 Doces.',
    price: 335.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 50 doces | Máx 2 sabores.',
    kitTotalSweets: 50,
    kitMaxFlavors: 2,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+15-20+Plus'
  },
  {
    id: 'kit-15-20-c',
    name: 'Kit 15-20 Pessoas (100 Doces)',
    description: 'Inclui Bolo + 100 Doces.',
    price: 420.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 100 doces | Máx 4 sabores.',
    kitTotalSweets: 100,
    kitMaxFlavors: 4,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+15-20+Super'
  },
  {
    id: 'kit-15-20-d',
    name: 'Kit 15-20 Pessoas (200 Doces)',
    description: 'Inclui Bolo + 200 Doces.',
    price: 590.00,
    category: 'Kits Festa',
    minQuantityRule: 'Total 200 doces | Máx 4 sabores.',
    kitTotalSweets: 200,
    kitMaxFlavors: 4,
    availableFlavors: TRADITIONAL_SWEETS_LIST,
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+15-20+Mega'
  },

  // --- DOCES TRADICIONAIS (Agrupado) ---
  {
    id: 'doces-tradicionais-mix',
    name: 'Doces Tradicionais (Selecione)',
    description: 'Cento R$ 185,00 | Unidade R$ 2,30. Monte seu pedido abaixo.',
    price: 2.30, // Using unit price for calculator
    category: 'Doces Tradicionais',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=Doces+Tradicionais',
    minQuantityRule: 'Mínimo 25 unidades por sabor.',
    minPerFlavor: 25,
    availableFlavors: TRADITIONAL_SWEETS_LIST
  },

  // --- DOCES FINOS (Agrupado + Separados) ---
  {
    id: 'doces-finos-mix',
    name: 'Doces Finos Variados',
    description: 'A partir de R$ 2,70. Selecione as quantidades.',
    price: 2.70,
    category: 'Doces Finos',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Doces+Finos',
    minQuantityRule: 'Mínimo 20 unidades por sabor.',
    minPerFlavor: 20,
    availableFlavors: [
      'Amor em pedaços', 
      'Brigadeiro Gourmet Hortelã', 'Brigadeiro Gourmet Laranja', 'Brigadeiro Gourmet KitKat', 'Brigadeiro Gourmet Meio amargo', 'Brigadeiro Gourmet Pistache', 'Brigadeiro Gourmet Branco Pérola',
      'Brownie trufado', 'Cereja glaçada', 
      'Camaféu Tradicional', 'Camaféu Chocolate', 'Camaféu Fondue',
      'Carapinhado', 'Damasco Recheado', 'Damasco Glaçado', 'Romeu e Julieta', 'Morango glaçado', 'Mini Brownies', 'Olho de tigre', 'Pistache', 'Ninho temático', 'Doce coquelita'
    ]
  },
  {
    id: 'tortilha-limao',
    name: 'Tortilha de Limão Siciliano',
    description: 'Unidade. Deliciosa tortilha de limão.',
    price: 3.60,
    category: 'Doces Finos',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Tortilha+Limao',
    minQuantityRule: 'Mínimo 15 unidades.',
    minPerFlavor: 15,
    availableFlavors: ['Tortilha de Limão Siciliano'] // Single flavor wrapper for stepper
  },
  {
    id: 'tortilha-especial',
    name: 'Tortilha Limão Siciliano Especial',
    description: 'Versão especial da tortilha.',
    price: 7.50,
    category: 'Doces Finos',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Tortilha+Especial',
    minQuantityRule: 'Mínimo 15 unidades.',
    minPerFlavor: 15,
    availableFlavors: ['Tortilha Especial']
  },

  // --- DOCES CARAMELADOS & BRULLÉ ---
  {
    id: 'caramelados-mix',
    name: 'Caramelados & Brullé',
    description: 'Caramelados R$ 2,50 | Brullé R$ 2,30.',
    price: 2.50, // Base price, might need note
    category: 'Doces Caramelados & Brullé',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Caramelados',
    minQuantityRule: 'Mínimo 15 unidades. (Preço base R$ 2,50)',
    minPerFlavor: 15,
    availableFlavors: [
      'Amendoim', 'Bala baiana', 'Crespinho de coco', 'Frutas vermelhas', 'Creme Brullé (R$ 2,30 - Ajuste no final)', 'Olho de Sogra Caramelado'
    ]
  },

  // --- DOCES ETÍLICOS ---
  {
    id: 'etilicos-mix',
    name: 'Doces Etílicos',
    description: 'Brigadeiros com ampolas e licores.',
    price: 3.80,
    category: 'Doces Etílicos',
    image: 'https://placehold.co/300x200/A3C9A8/FFFFFF?text=Etilicos',
    minQuantityRule: 'Mínimo 20 unidades.',
    minPerFlavor: 20,
    availableFlavors: [
      'Brigadeiro c/ cachaça', 'Champanhe', 'Vinho tinto', 'Vinho suave', 'Amarula', 'Cassis', 'Cereja', 'Menta', 'Aperol', 'Whisky', 'Copinho de mousse e licor', 'Gin'
    ]
  },

  // --- BOMBONS (3 Categorias) ---
  {
    id: 'bombons-tradicionais',
    name: 'Bombons Tradicionais',
    description: 'Sabores clássicos cobertos com chocolate.',
    price: 2.60,
    category: 'Bombons Tradicionais',
    image: 'https://placehold.co/300x200/D59696/FFFFFF?text=Bombons+Trad',
    minQuantityRule: 'Mínimo 15 unidades.',
    minPerFlavor: 15,
    availableFlavors: [
      'Amendoim', 'Abacaxi', 'Brigadeiro Amargo', 'Brigadeiro Branco', 'Brigadeiro Tradicional', 'Coco', 'Doce de leite', 'Limão', 'Maracujá', 'Oreo', 'Cereja pedaços'
    ]
  },
  {
    id: 'bombons-especiais',
    name: 'Bombons Especiais',
    description: 'Sabores premium e frutas inteiras.',
    price: 2.80,
    category: 'Bombons Especiais',
    image: 'https://placehold.co/300x200/8B0000/FFFFFF?text=Bombons+Especiais',
    minQuantityRule: 'Mínimo 15 unidades.',
    minPerFlavor: 15,
    availableFlavors: [
      'Cereja inteira', 'Damasco', 'Nozes', 'Ninho Nutella', 'Pistache', 'Uva verde'
    ]
  },
  {
    id: 'bombons-abertos',
    name: 'Bombons Abertos',
    description: 'Copinhos de chocolate recheados.',
    price: 2.80,
    category: 'Bombons Abertos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bombons+Abertos',
    minQuantityRule: 'Mínimo 15 unidades.',
    minPerFlavor: 15,
    availableFlavors: [
      'Physalis', 'Cereja', 'Ostra', 'Geleia de Frutas Vermelhas'
    ]
  },

  // --- BALAS DE BRIGADEIRO GOURMET ---
  {
    id: 'balas-brigadeiro',
    name: 'Balas de Brigadeiro Gourmet',
    description: 'Escolha a embalagem e os sabores.',
    price: 7.50, // This is just a placeholder, overridden by packaging
    category: 'Balas de Brigadeiro Gourmet',
    image: 'https://placehold.co/300x200/8B5A2B/FFFFFF?text=Balas+Gourmet',
    minQuantityRule: 'Mínimo 10 unidades.',
    minPerFlavor: 10,
    packagingOptions: [
      { label: 'Unidade Simples', price: 7.50 },
      { label: 'Com Tag', price: 8.50 },
      { label: 'Saquinho de Juta', price: 10.00 },
      { label: 'Caixa Acrílico', price: 12.50 }
    ],
    availableFlavors: [
      'Chocolate Amargo', 'Chocolate Branco', 'Café', 'Ninho', 'Oreo', 'Frutas Vermelhas', 'Churros', 'Morango'
    ]
  },

  // --- SUSPIROS ---
  {
    id: 'suspiros-mix',
    name: 'Suspiros',
    description: 'Pirulitos e Rosetas Recheadas.',
    price: 4.00,
    category: 'Suspiros',
    image: 'https://placehold.co/300x200/FADADD/FFFFFF?text=Suspiros',
    minQuantityRule: 'Mínimo 10 unidades.',
    minPerFlavor: 10,
    availableFlavors: [
      'Pirulito de Suspiro', 'Suspiro Recheado (Roseta) Doce de Leite', 'Suspiro Recheado (Roseta) Brigadeiro', 'Pavlova'
    ]
  },

  // --- LEMBRANCINHAS ---
  {
    id: 'lembrancinhas-mix',
    name: 'Lembrancinhas',
    description: 'Pão de mel, Bem-vividos, Brownies.',
    price: 6.00,
    category: 'Lembrancinhas',
    image: 'https://placehold.co/300x200/8B5A2B/FFFFFF?text=Lembrancinhas',
    minQuantityRule: 'Consulte quantidade mínima.',
    availableFlavors: [
      'Pão de Mel (R$ 6,00)', 'Bem-vivido / Nascido (R$ 5,50)', 'Brownie Embalado (R$ 6,50)'
    ]
  },

  // --- PERSONALIZADOS ---
  {
    id: 'personalizados-mix',
    name: 'Doces Personalizados',
    description: 'Cupcakes e Brownies com decoração.',
    price: 9.00,
    category: 'Personalizados',
    image: 'https://placehold.co/300x200/E6B3B3/FFFFFF?text=Personalizados',
    minQuantityRule: 'Mínimo 6 unidades.',
    availableFlavors: [
      'Cupcake 2D/3D (R$ 12,00)', 'Brownie Palito Decorado (R$ 9,00)'
    ]
  },

  // --- TORTAS ---
  {
    id: 'torta-doce',
    name: 'Torta Doce (15-20 p)',
    description: 'Sabores: Choc Belga, Limão ou Maracujá.',
    price: 230.00,
    category: 'Tortas',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=Torta+Doce'
  },
  {
    id: 'torta-saladeira',
    name: 'Torta Saladeira',
    description: 'Torta salgada especial da casa (Frango com Catupiry).',
    price: 120.00,
    category: 'Tortas',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=Torta+Salgada'
  },

  // --- BEM-CASADOS ---
  {
    id: 'bem-casados-mix',
    name: 'Bem-Casados',
    description: 'Clássicos, Especiais e Luxo.',
    price: 5.90,
    category: 'Bem-Casados',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Bem-Casados',
    minQuantityRule: 'Mínimo 20 unidades.',
    minPerFlavor: 20,
    availableFlavors: [
      'Clássico (Crepom/Cetim) - R$ 5,90',
      'Especial (Flor/Tag) - R$ 6,90',
      'Sofisticado (Renda/Juta) - R$ 7,90',
      'Luxo (Pingente) - R$ 9,90'
    ]
  }
];