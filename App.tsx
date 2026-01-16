import React, { useState, useMemo } from 'react';
import { ShoppingBag, Instagram, Phone, Star, Clock, AlertCircle, CreditCard, Truck, ChevronDown, ChevronUp } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, Category, ProductOptions } from './types';
import CartModal from './components/CartModal';
import ProductCard from './components/ProductCard';
import ProductOptionsModal from './components/ProductOptionsModal';
import Hero from './components/Hero';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [isCategoryDropdownOpen, setIsCategoryDropdownOpen] = useState(false);
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Customization Modal State
  const [isOptionsModalOpen, setIsOptionsModalOpen] = useState(false);
  const [productToCustomize, setProductToCustomize] = useState<Product | null>(null);

  // Derived state
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todos') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Handlers
  const handleProductClick = (product: Product) => {
    // Now always opens modal as per requirement
    setProductToCustomize(product);
    setIsOptionsModalOpen(true);
  };

  const addToCart = (product: Product, options: ProductOptions, finalPrice: number) => {
    setCart(prev => {
      // Create a unique ID including all options
      // For stepper items, we include the breakdown string in the ID to separate different flavor combos
      const flavorStr = options.flavors 
        ? JSON.stringify(options.flavors.sort((a,b) => a.name.localeCompare(b.name))) 
        : '';

      const cartItemId = `${product.id}-${options.clientName}-${options.massa || ''}-${options.recheio || ''}-${options.packaging?.label || ''}-${options.note || ''}-${flavorStr}`;

      const existing = prev.find(item => item.id === cartItemId);
      
      if (existing) {
        return prev.map(item => 
          item.id === cartItemId ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      
      return [...prev, { 
        ...product, 
        id: cartItemId, 
        quantity: 1,
        selectedOptions: options,
        finalPrice: finalPrice
      }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => {
      return prev.map(item => {
        if (item.id === id) {
          const newQuantity = item.quantity + delta;
          return newQuantity > 0 ? { ...item, quantity: newQuantity } : item;
        }
        return item;
      });
    });
  };

  const handleCategorySelect = (cat: Category) => {
    setSelectedCategory(cat);
    setIsCategoryDropdownOpen(false);
  };

  return (
    <div className="min-h-screen bg-cream font-body pb-20">
      
      {/* --- HEADER --- */}
      <header className="sticky top-0 z-40 bg-cream/90 backdrop-blur-md shadow-sm border-b border-coffee/5">
        <div className="max-w-6xl mx-auto px-4 py-3 flex justify-between items-center">
          {/* Logo */}
          <div className="flex flex-col">
            <h1 className="font-script text-3xl md:text-4xl text-coffee">Sonho Meu</h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-coffee-light font-heading -mt-1">Confeitaria Artesanal</span>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a 
              href="https://instagram.com/bhsonhomeuconfeitaria" 
              target="_blank" 
              rel="noreferrer"
              className="hidden md:flex text-coffee/70 hover:text-pastel-pink-dark transition-colors"
            >
              <Instagram size={22} />
            </a>
            
            <button 
              onClick={() => setIsCartOpen(true)}
              className="relative bg-pastel-pink hover:bg-pastel-pink-dark text-coffee p-2 rounded-full transition-colors shadow-sm"
            >
              <ShoppingBag size={24} />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-coffee text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full animate-bounce">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* --- HERO --- */}
      <Hero />

      {/* --- STATIC RULES SECTION --- */}
      <div className="bg-white border-b border-coffee/5 py-8 px-4">
        <div className="max-w-6xl mx-auto">
          <h3 className="font-heading font-bold text-center text-coffee mb-6 flex items-center justify-center gap-2">
             INFORMAÇÕES IMPORTANTES
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-sm text-coffee">
            
            <div className="flex items-center gap-4 bg-cream p-4 rounded-lg border border-coffee/5">
              <div className="bg-pastel-pink/30 p-2 rounded-full text-coffee">
                <Clock size={20} />
              </div>
              <p>Pedidos com min. <span className="font-bold">24h de antecedência</span>.</p>
            </div>

            <div className="flex items-center gap-4 bg-cream p-4 rounded-lg border border-coffee/5">
               <div className="bg-pastel-pink/30 p-2 rounded-full text-coffee">
                <CreditCard size={20} />
              </div>
              <p>Confirmação mediante <span className="font-bold">50% de sinal</span>.</p>
            </div>

            <div className="flex items-center gap-4 bg-cream p-4 rounded-lg border border-coffee/5">
               <div className="bg-pastel-pink/30 p-2 rounded-full text-coffee">
                <AlertCircle size={20} />
              </div>
              <p>Cancelamento até <span className="font-bold">3 dias antes</span>.</p>
            </div>

            <div className="flex items-center gap-4 bg-cream p-4 rounded-lg border border-coffee/5">
               <div className="bg-pastel-pink/30 p-2 rounded-full text-coffee">
                <Truck size={20} />
              </div>
              <p>Entregas via <span className="font-bold">Uber Flash (Carro)</span> por conta do cliente.</p>
            </div>

          </div>
        </div>
      </div>

      {/* --- CATEGORY DROPDOWN FILTER (Updated Style) --- */}
      <div className="sticky top-[73px] z-30 bg-cream py-4 border-b border-coffee/5 shadow-sm">
        <div className="max-w-6xl mx-auto px-4 flex justify-center">
          <div className="relative">
            <button
              onClick={() => setIsCategoryDropdownOpen(!isCategoryDropdownOpen)}
              className="flex items-center gap-3 bg-white hover:bg-gray-50 text-coffee border border-coffee/20 font-heading font-bold px-8 py-3 rounded-full transition-all duration-300 shadow-sm min-w-[200px] justify-between"
            >
              <span>{selectedCategory}</span>
              {isCategoryDropdownOpen ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
            </button>

            {/* Dropdown Menu */}
            {isCategoryDropdownOpen && (
              <>
                {/* Invisible backdrop to close on click outside */}
                <div 
                  className="fixed inset-0 z-20 cursor-default"
                  onClick={() => setIsCategoryDropdownOpen(false)}
                ></div>
                
                <div className="absolute top-full mt-2 left-1/2 -translate-x-1/2 w-72 bg-white rounded-2xl shadow-xl border border-coffee/10 z-30 overflow-hidden animate-fade-in">
                  <div className="max-h-[60vh] overflow-y-auto p-2 space-y-1">
                    {CATEGORIES.map(cat => (
                      <button
                        key={cat}
                        onClick={() => handleCategorySelect(cat)}
                        className={`
                          w-full text-left px-4 py-3 rounded-xl text-sm font-heading font-medium transition-colors
                          ${selectedCategory === cat 
                            ? 'bg-coffee text-white' 
                            : 'text-coffee hover:bg-cream'
                          }
                        `}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Category Title Display */}
        <div className="mb-8 flex items-center gap-4">
          <div className="h-px bg-coffee/20 flex-1"></div>
          <h2 className="font-script text-4xl text-coffee text-center">{selectedCategory}</h2>
          <div className="h-px bg-coffee/20 flex-1"></div>
        </div>

        {/* Product Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProducts.map(product => (
            <ProductCard 
              key={product.id} 
              product={product} 
              onAdd={handleProductClick} 
            />
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-20 text-coffee/50">
            <p>Nenhum produto encontrado nesta categoria.</p>
          </div>
        )}
      </main>

      {/* --- FOOTER --- */}
      <footer className="bg-white border-t border-coffee/10 mt-12 py-10 px-4">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div>
            <h3 className="font-script text-3xl text-coffee mb-2">Sonho Meu Confeitaria</h3>
            <p className="text-coffee-light text-sm italic">Transformando açúcar em afeto.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 text-sm text-coffee/80 font-body">
            <div className="flex flex-col items-center gap-2">
              <div className="bg-pastel-pink/30 p-2 rounded-full"><Instagram size={18} className="text-coffee"/></div>
              <span>@bhsonhomeuconfeitaria</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-pastel-pink/30 p-2 rounded-full"><Phone size={18} className="text-coffee"/></div>
              <span>(31) 98832-6783</span>
            </div>
            <div className="flex flex-col items-center gap-2">
              <div className="bg-pastel-pink/30 p-2 rounded-full"><Star size={18} className="text-coffee"/></div>
              <span>Seg-Sex: 09h-19h<br/>Sáb: 09h-17h</span>
            </div>
          </div>

          <p className="text-xs text-coffee/40 pt-6 border-t border-coffee/5">
            © {new Date().getFullYear()} Sonho Meu Confeitaria. Todos os direitos reservados.
          </p>
        </div>
      </footer>

      {/* --- MODALS --- */}
      <CartModal 
        isOpen={isCartOpen} 
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onRemove={removeFromCart}
        onUpdateQuantity={updateQuantity}
      />

      <ProductOptionsModal
        isOpen={isOptionsModalOpen}
        onClose={() => setIsOptionsModalOpen(false)}
        product={productToCustomize}
        onConfirm={addToCart}
      />
    </div>
  );
}