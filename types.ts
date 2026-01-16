export interface ProductPackaging {
  label: string;
  price: number;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  unit?: string; // e.g., "unidade", "cento", "kg"
  availableFlavors?: string[]; // List of flavors to display in modal
  minQuantityRule?: string; // e.g. "Mínimo 20 unidades"
  minPerFlavor?: number; // The numeric value for validation (e.g., 25)
  packagingOptions?: ProductPackaging[]; // For Balas de Brigadeiro logic
  
  // Kit Specific Rules
  kitTotalSweets?: number; // Exact number of sweets in the kit (e.g. 20)
  kitMaxFlavors?: number; // Max distinct flavors allowed (e.g. 1, 2, 4)
}

export interface SelectedFlavor {
  name: string;
  quantity: number;
}

export interface ProductOptions {
  clientName?: string;
  massa?: string;
  recheio?: string;
  note?: string; // Used for general description on non-cake items
  packaging?: ProductPackaging; // Selected packaging option
  flavors?: SelectedFlavor[]; // For stepper-based items
}

export interface CartItem extends Product {
  quantity: number; // For Stepper items, this is 1 (representing the "batch" of sweets), the distinct counts are in options
  selectedOptions?: ProductOptions;
  finalPrice: number; // Total price of the batch
}

export type Category = 
  | 'Todos'
  | 'Bolos'
  | 'Kits Festa'
  | 'Doces Tradicionais'
  | 'Doces Finos'
  | 'Doces Caramelados & Brullé'
  | 'Doces Etílicos'
  | 'Bombons Tradicionais'
  | 'Bombons Especiais'
  | 'Bombons Abertos'
  | 'Balas de Brigadeiro Gourmet'
  | 'Suspiros'
  | 'Lembrancinhas'
  | 'Personalizados'
  | 'Tortas'
  | 'Bem-Casados';