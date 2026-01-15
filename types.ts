export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  unit?: string; // e.g., "unidade", "cento", "kg"
}

export interface CartItem extends Product {
  quantity: number;
}

export type Category = 
  | 'Todos'
  | 'Bolos'
  | 'Kits Festa'
  | 'Doces Tradicionais'
  | 'Doces Finos'
  | 'Bem-Casados'
  | 'Lembrancinhas'
  | 'Tortas';