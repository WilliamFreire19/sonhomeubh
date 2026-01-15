import React from 'react';
import { Plus } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onAdd: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAdd }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition-all duration-300 group border border-coffee/5 flex flex-col h-full">
      <div className="relative overflow-hidden h-48">
        <img 
          src={product.image} 
          alt={product.name} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      </div>
      
      <div className="p-5 flex flex-col flex-1">
        <h3 className="font-heading font-bold text-coffee text-lg mb-1">{product.name}</h3>
        <p className="font-body text-coffee-light text-sm mb-4 line-clamp-2 flex-1">{product.description}</p>
        
        <div className="flex items-center justify-between mt-auto pt-4 border-t border-dashed border-coffee/10">
          <span className="font-heading font-bold text-coffee text-lg">
            R$ {product.price.toFixed(2)}
          </span>
          <button 
            onClick={() => onAdd(product)}
            className="bg-soft-green text-coffee hover:bg-green-300 px-4 py-2 rounded-full flex items-center gap-1 text-sm font-bold transition-colors shadow-sm"
          >
            <Plus size={16} />
            Adicionar
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;