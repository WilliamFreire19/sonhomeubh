import React, { useState, useMemo } from 'react';
import { ShoppingBag, Instagram, Phone, Info, Star } from 'lucide-react';
import { PRODUCTS, CATEGORIES } from './constants';
import { Product, CartItem, Category } from './types';
import CartModal from './components/CartModal';
import InfoModal from './components/InfoModal';
import ProductCard from './components/ProductCard';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<Category>('Todos');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isInfoOpen, setIsInfoOpen] = useState(false);

  // Derived state
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === 'Todos') return PRODUCTS;
    return PRODUCTS.filter(p => p.category === selectedCategory);
  }, [selectedCategory]);

  // Handlers
  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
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

      {/* --- INFO BANNER --- */}
      <div className="bg-coffee text-white py-2 px-4 text-center">
        <button 
          onClick={() => setIsInfoOpen(true)}
          className="text-xs md:text-sm font-heading tracking-wide flex items-center justify-center gap-2 hover:text-pastel-pink transition-colors mx-auto"
        >
          <Info size={16} />
          LEIA ANTES DE PEDIR: Como Encomendar & Regras
        </button>
      </div>

      {/* --- CATEGORY NAV --- */}
      <nav className="sticky top-[73px] z-30 bg-cream py-4 border-b border-coffee/5 shadow-sm">
        <div className="max-w-6xl mx-auto overflow-x-auto hide-scroll px-4">
          <div className="flex gap-3 min-w-max">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`
                  px-5 py-2 rounded-full text-sm font-heading font-medium transition-all duration-300
                  ${selectedCategory === cat 
                    ? 'bg-coffee text-white shadow-md transform scale-105' 
                    : 'bg-white text-coffee border border-coffee/10 hover:border-coffee/30 hover:bg-gray-50'
                  }
                `}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* --- MAIN CONTENT --- */}
      <main className="max-w-6xl mx-auto px-4 py-8">
        
        {/* Category Title */}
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
              onAdd={addToCart} 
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

      <InfoModal 
        isOpen={isInfoOpen} 
        onClose={() => setIsInfoOpen(false)} 
      />
    </div>
  );
}