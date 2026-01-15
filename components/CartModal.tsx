import React from 'react';
import { X, Trash2, ShoppingBag, MessageCircle } from 'lucide-react';
import { CartItem } from '../types';
import { WHATSAPP_NUMBER } from '../constants';

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
}

const CartModal: React.FC<CartModalProps> = ({ isOpen, onClose, cart, onRemove, onUpdateQuantity }) => {
  if (!isOpen) return null;

  const total = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;

    let message = `Olá! Gostaria de fazer um pedido na *Sonho Meu Confeitaria*:\n\n`;
    
    cart.forEach(item => {
      message += `▪️ ${item.quantity}x ${item.name} - R$ ${(item.price * item.quantity).toFixed(2)}\n`;
    });

    message += `\n*Total: R$ ${total.toFixed(2)}*`;
    message += `\n\nAguardo confirmação para pagamento do sinal.`;

    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(url, '_blank');
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/30 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      ></div>

      {/* Sidebar */}
      <div className="relative w-full max-w-md bg-cream h-full shadow-2xl flex flex-col animate-slide-in-right">
        
        {/* Header */}
        <div className="bg-pastel-pink p-6 flex justify-between items-center shadow-sm">
          <div className="flex items-center gap-3">
            <ShoppingBag className="text-coffee" />
            <h2 className="font-heading font-bold text-xl text-coffee">Seu Carrinho</h2>
          </div>
          <button onClick={onClose} className="text-coffee hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-coffee/50">
              <ShoppingBag size={48} className="mb-4 opacity-50" />
              <p className="font-body text-lg">Seu carrinho está vazio.</p>
              <button onClick={onClose} className="mt-4 text-coffee underline font-heading text-sm">
                Voltar ao cardápio
              </button>
            </div>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="bg-white p-4 rounded-xl shadow-sm border border-coffee/5 flex gap-4">
                <img 
                  src={item.image} 
                  alt={item.name} 
                  className="w-16 h-16 object-cover rounded-lg bg-gray-100"
                />
                <div className="flex-1">
                  <h3 className="font-heading font-semibold text-coffee text-sm">{item.name}</h3>
                  <p className="text-coffee-light text-sm">R$ {item.price.toFixed(2)}</p>
                  
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center gap-3 bg-cream rounded-full px-2 py-1 border border-coffee/10">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="text-coffee w-6 h-6 flex items-center justify-center hover:bg-coffee/10 rounded-full"
                      >
                        -
                      </button>
                      <span className="font-bold text-coffee text-sm w-4 text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="text-coffee w-6 h-6 flex items-center justify-center hover:bg-coffee/10 rounded-full"
                      >
                        +
                      </button>
                    </div>
                    <button 
                      onClick={() => onRemove(item.id)}
                      className="text-red-400 hover:text-red-600 transition-colors p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-coffee/10">
            <div className="flex justify-between items-center mb-4">
              <span className="font-body text-coffee text-lg">Total</span>
              <span className="font-heading font-bold text-coffee text-2xl">R$ {total.toFixed(2)}</span>
            </div>
            
            <button 
              onClick={handleCheckout}
              className="w-full bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-heading font-bold uppercase tracking-wide flex items-center justify-center gap-2 transition-all shadow-lg hover:shadow-xl"
            >
              <MessageCircle size={20} />
              Finalizar no WhatsApp
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;