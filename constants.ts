import { Product, Category } from './types';

export const WHATSAPP_NUMBER = '5531988326783';

export const CATEGORIES: Category[] = [
  'Todos',
  'Bolos',
  'Kits Festa',
  'Doces Tradicionais',
  'Doces Finos',
  'Bem-Casados',
  'Lembrancinhas',
  'Tortas'
];

export const PRODUCTS: Product[] = [
  // Bolos
  {
    id: 'bolo-15',
    name: 'Bolo 15cm',
    description: 'Serve 10-15 pessoas. Massas: Baunilha, Choc, Churros. (Red Velvet +R$20)',
    price: 220.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+15cm'
  },
  {
    id: 'bolo-17',
    name: 'Bolo 17cm',
    description: 'Serve 15-20 pessoas. Massas: Baunilha, Choc, Churros. (Red Velvet +R$20)',
    price: 250.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+17cm'
  },
  {
    id: 'bolo-20',
    name: 'Bolo 20cm',
    description: 'Serve 25-30 pessoas. Massas: Baunilha, Choc, Churros. (Red Velvet +R$20)',
    price: 280.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+20cm'
  },
  {
    id: 'bolo-25',
    name: 'Bolo 25cm',
    description: 'Serve 35-40 pessoas. Massas: Baunilha, Choc, Churros. (Red Velvet +R$20)',
    price: 390.00,
    category: 'Bolos',
    image: 'https://placehold.co/300x200/FADADD/8B5A2B?text=Bolo+25cm'
  },
  
  // Kits Festa
  {
    id: 'kit-p',
    name: 'Kit Festa P (6-8 Pessoas)',
    description: 'Inclui bolo e 20 doces variados.',
    price: 195.00,
    category: 'Kits Festa',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+P'
  },
  {
    id: 'kit-m',
    name: 'Kit Festa M (10-15 Pessoas)',
    description: 'Inclui bolo e 25 doces variados.',
    price: 260.00,
    category: 'Kits Festa',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+M'
  },
  {
    id: 'kit-g',
    name: 'Kit Festa G (15-20 Pessoas)',
    description: 'Inclui bolo e 50 doces variados.',
    price: 335.00,
    category: 'Kits Festa',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Kit+G'
  },

  // Doces Tradicionais
  {
    id: 'doces-cento',
    name: 'Cento de Doces Tradicionais',
    description: '100 unidades. Sabores: Brigadeiro, Beijinho, Cajuzinho, Ele e Ela, Ninho c/ Nutella, Churros.',
    price: 185.00,
    category: 'Doces Tradicionais',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=Cento+Doces'
  },
  {
    id: 'doces-25',
    name: 'Kit 25 Doces Tradicionais',
    description: 'Quantidade mínima (25un) a R$ 2,30/un.',
    price: 57.50,
    category: 'Doces Tradicionais',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=25+Doces'
  },

  // Doces Finos
  {
    id: 'doces-finos-20',
    name: 'Kit 20 Doces Finos',
    description: 'Camaféu, Pistache, Damasco, Cereja. (Min 20un a R$ 2,70).',
    price: 54.00,
    category: 'Doces Finos',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Doces+Finos'
  },
  {
    id: 'tortilha-limao',
    name: 'Tortilha de Limão',
    description: 'Unidade. Deliciosa tortilha de limão.',
    price: 3.60,
    category: 'Doces Finos',
    image: 'https://placehold.co/300x200/D4AF37/FFFFFF?text=Tortilha'
  },

  // Bem-Casados
  {
    id: 'bem-casado-classico',
    name: 'Bem-Casado Clássico',
    description: 'Embalagem Crepom/Cetim.',
    price: 5.90,
    category: 'Bem-Casados',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Classico'
  },
  {
    id: 'bem-casado-especial',
    name: 'Bem-Casado Especial',
    description: 'Decoração com Flor/Tag.',
    price: 6.90,
    category: 'Bem-Casados',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Especial'
  },
  {
    id: 'bem-casado-sofisticado',
    name: 'Bem-Casado Sofisticado',
    description: 'Embalagem Renda/Juta.',
    price: 7.90,
    category: 'Bem-Casados',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Sofisticado'
  },
  {
    id: 'bem-casado-pingente',
    name: 'Bem-Casado c/ Pingente',
    description: 'O mais luxuoso da coleção.',
    price: 9.90,
    category: 'Bem-Casados',
    image: 'https://placehold.co/300x200/E6B3B3/8B5A2B?text=Pingente'
  },

  // Lembrancinhas
  {
    id: 'pao-de-mel',
    name: 'Pão de Mel',
    description: 'Recheado e coberto com chocolate.',
    price: 6.00,
    category: 'Lembrancinhas',
    image: 'https://placehold.co/300x200/8B5A2B/FFFFFF?text=Pao+de+Mel'
  },
  {
    id: 'brownie-palito',
    name: 'Brownie no Palito',
    description: 'Delicioso brownie banhado.',
    price: 7.50,
    category: 'Lembrancinhas',
    image: 'https://placehold.co/300x200/8B5A2B/FFFFFF?text=Brownie'
  },
  {
    id: 'bala-brigadeiro',
    name: 'Bala de Brigadeiro',
    description: 'Saquinho com balas artesanais.',
    price: 7.50,
    category: 'Lembrancinhas',
    image: 'https://placehold.co/300x200/8B5A2B/FFFFFF?text=Balas'
  },

  // Tortas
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
    description: 'Torta salgada especial da casa.',
    price: 120.00,
    category: 'Tortas',
    image: 'https://placehold.co/300x200/FDFBF7/8B5A2B?text=Torta+Salgada'
  }
];