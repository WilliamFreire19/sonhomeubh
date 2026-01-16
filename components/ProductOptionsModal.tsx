import React, { useState, useEffect } from 'react';
import { X, Check, AlertTriangle, User, PenLine, Box, Info, Minus, Plus, Cake } from 'lucide-react';
import { Product, ProductOptions, ProductPackaging } from '../types';
import { CAKE_DOUGHS, CAKE_FILLINGS } from '../constants';

interface ProductOptionsModalProps {
  isOpen: boolean;
  onClose: () => void;
  product: Product | null;
  onConfirm: (product: Product, options: ProductOptions, finalPrice: number) => void;
}

const ProductOptionsModal: React.FC<ProductOptionsModalProps> = ({ isOpen, onClose, product, onConfirm }) => {
  const [clientName, setClientName] = useState<string>('');
  
  // States for Cakes (and Kits)
  const [massa, setMassa] = useState<string>('');
  const [recheio, setRecheio] = useState<string>('');
  
  // State for Others (Textarea)
  const [note, setNote] = useState<string>('');
  
  // State for Packaging
  const [selectedPackaging, setSelectedPackaging] = useState<ProductPackaging | undefined>(undefined);
  
  // State for Quantity Steppers (Flavor -> Count)
  const [flavorQuantities, setFlavorQuantities] = useState<{[key: string]: number}>({});

  const [priceModifier, setPriceModifier] = useState(0);

  // Determine the interaction mode based on product data
  const isBolo = product?.category === 'Bolos';
  const isKit = product?.category === 'Kits Festa';
  
  // Use steppers if it has available flavors AND (it's NOT a Kit OR it IS a Kit with explicit flavor list)
  // Logic update: Kits now use steppers too, but mixed with Cake Selectors
  const useSteppers = product?.availableFlavors && product.availableFlavors.length > 0;

  // Reset state when product changes
  useEffect(() => {
    if (isOpen) {
      setClientName('');
      setMassa('');
      setRecheio('');
      setNote('');
      setPriceModifier(0);
      setFlavorQuantities({});
      
      // Default packaging
      if (product?.packagingOptions && product.packagingOptions.length > 0) {
        setSelectedPackaging(product.packagingOptions[0]);
      } else {
        setSelectedPackaging(undefined);
      }
    }
  }, [isOpen, product]);

  // Handle Price Updates based on Red Velvet (Applies to Bolos and Kits)
  useEffect(() => {
    let modifier = 0;
    // Cake Logic applied to both Bolos and Kits
    if (isBolo || isKit) {
      if (massa === 'Red Velvet') {
        modifier += 20;
        setRecheio('Cream Cheese com Ninho e Geleia de Frutas Vermelhas');
      } else {
        if (recheio === 'Cream Cheese com Ninho e Geleia de Frutas Vermelhas') {
          setRecheio('');
        }
      }
    }
    setPriceModifier(modifier);
  }, [massa, isBolo, isKit, recheio]);

  if (!isOpen || !product) return null;

  // STEPPER LOGIC
  const handleQuantityChange = (flavor: string, delta: number) => {
    setFlavorQuantities(prev => {
      const current = prev[flavor] || 0;
      
      // Logic for KITS
      if (isKit && product.kitTotalSweets && product.kitMaxFlavors) {
        const totalSelected = Object.values(prev).reduce((a, b) => a + b, 0);
        const distinctFlavors = Object.values(prev).filter(q => q > 0).length;
        
        let next = current;

        if (delta > 0) {
          // Check Total Limit
          if (totalSelected >= product.kitTotalSweets) return prev; // Max reached
          
          // Check Variety Limit (Only if starting a new flavor from 0)
          if (current === 0 && distinctFlavors >= product.kitMaxFlavors) return prev; // Variety limit reached

          next = current + 1;
        } else {
          // Decrement
          if (current > 0) next = current - 1;
        }
        return { ...prev, [flavor]: next };
      }

      // Logic for Standard Steppers (Min Rules)
      const minRule = product.minPerFlavor || 1;
      let next = current;

      if (delta > 0) {
        if (current === 0) next = minRule; // Jump to min
        else next = current + 1;
      } else {
        if (current === minRule) next = 0; // Drop to 0 from min
        else if (current > 0) next = current - 1;
      }

      return { ...prev, [flavor]: next };
    });
  };

  // CALCULATE TOTALS
  const getTotalItems = () => {
    if (useSteppers) {
      return Object.values(flavorQuantities).reduce((a, b) => a + b, 0);
    }
    return 1; 
  };

  const getFinalPrice = () => {
    if (useSteppers && !isKit) { // Kits have fixed price + modifiers, simple sweets calculate by unit
      const totalCount = getTotalItems();
      const unitPrice = selectedPackaging ? selectedPackaging.price : product.price;
      return totalCount * unitPrice;
    }
    // For Cakes/Kits
    const base = selectedPackaging ? selectedPackaging.price : product.price;
    return base + priceModifier;
  };

  const finalPrice = getFinalPrice();
  const totalItemsCount = getTotalItems();

  const handleConfirm = () => {
    // Validation
    if (!clientName.trim()) return;
    
    // Construct Options Object
    const options: ProductOptions = { clientName, packaging: selectedPackaging };

    if (isBolo) {
      if (!massa || !recheio) return;
      options.massa = massa;
      options.recheio = recheio;
    } else if (isKit) {
       // Kit requires Cake Options AND Sweets
       if (!massa || !recheio) return;
       options.massa = massa;
       options.recheio = recheio;

       // Flavors
       const activeFlavors = Object.entries(flavorQuantities)
        .filter(([_, qty]) => qty > 0)
        .map(([name, quantity]) => ({ name, quantity }));
       
       options.flavors = activeFlavors;
    } else if (useSteppers) {
      // Standard Sweets
      const activeFlavors = Object.entries(flavorQuantities)
        .filter(([_, qty]) => qty > 0)
        .map(([name, quantity]) => ({ name, quantity }));
      
      if (activeFlavors.length === 0) return;
      options.flavors = activeFlavors;
    } else {
      // Generic
      if (!note.trim()) return;
      options.note = note;
    }
    
    onConfirm(product, options, finalPrice);
    onClose();
  };
  
  // Validation for button state
  let isValid = clientName.trim().length > 0;

  if (isBolo) {
    isValid = isValid && !!massa && !!recheio;
  } else if (isKit) {
    const totalSweets = getTotalItems();
    isValid = isValid && !!massa && !!recheio && (totalSweets === (product.kitTotalSweets || 0));
  } else if (useSteppers) {
    const activeFlavors = Object.values(flavorQuantities).filter(q => q > 0);
    const hasItems = activeFlavors.length > 0;
    const meetsMin = activeFlavors.every(q => q >= (product.minPerFlavor || 0));
    isValid = isValid && hasItems && meetsMin;
  } else {
    isValid = isValid && note.trim().length > 0;
  }

  // Render Cake Selectors (Reusable)
  const renderCakeSelectors = () => (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-coffee font-bold border-b border-coffee/10 pb-2">
        <Cake size={18} />
        <h3>Configuração do Bolo</h3>
      </div>
      <div>
        <label className="block text-sm font-bold mb-2">Escolha a Massa <span className="text-red-500">*</span></label>
        <select 
          value={massa}
          onChange={(e) => setMassa(e.target.value)}
          className="w-full p-3 bg-white border border-coffee/20 rounded-lg focus:outline-none focus:border-coffee text-coffee"
        >
          <option value="" disabled>Selecione a massa...</option>
          {CAKE_DOUGHS.map(d => (
            <option key={d} value={d}>{d}</option>
          ))}
        </select>
      </div>

      <div>
        <label className="block text-sm font-bold mb-2">Escolha o Recheio <span className="text-red-500">*</span></label>
        <select 
          value={recheio}
          onChange={(e) => setRecheio(e.target.value)}
          disabled={massa === 'Red Velvet'}
          className={`w-full p-3 bg-white border border-coffee/20 rounded-lg focus:outline-none focus:border-coffee text-coffee ${massa === 'Red Velvet' ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : ''}`}
        >
          <option value="" disabled>Selecione o recheio...</option>
          {CAKE_FILLINGS.map(f => (
            <option key={f} value={f}>{f}</option>
          ))}
        </select>
      </div>

      <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm space-y-2">
        <div className="flex items-center gap-2 text-amber-800 font-bold mb-1">
          <AlertTriangle size={16} />
          <span>IMPORTANTE</span>
        </div>
        <ul className="list-disc list-inside text-amber-900/80 space-y-1 text-xs">
          <li>Flores naturais têm acréscimo no valor (consultar).</li>
          <li><span className="font-semibold">Red Velvet:</span> Acréscimo de R$ 20,00.</li>
        </ul>
      </div>
    </div>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-cream w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-fade-in flex flex-col max-h-[90vh]">
        
        {/* Header */}
        <div className="relative bg-white border-b border-coffee/10 p-4 shrink-0 flex gap-4 items-center">
             <div className="w-16 h-16 rounded-lg overflow-hidden shrink-0 border border-coffee/10">
                <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
             </div>
             <div className="flex-1">
                 <h2 className="font-heading font-bold text-coffee text-lg leading-tight">{product.name}</h2>
                 <p className="text-coffee-light font-bold">
                    {useSteppers && !selectedPackaging && !isKit ? `R$ ${product.price.toFixed(2)} / un` : 
                     selectedPackaging ? `A partir de R$ ${selectedPackaging.price.toFixed(2)}` :
                     `R$ ${product.price.toFixed(2)}`}
                 </p>
             </div>
             <button onClick={onClose} className="bg-gray-100 hover:bg-gray-200 text-coffee p-2 rounded-full transition-colors">
                <X size={20} />
             </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto font-body text-coffee space-y-6 flex-1">
          
          {/* Client Name - Mandatory */}
          <div>
            <label className="flex items-center gap-2 text-sm font-bold mb-2 text-coffee">
              <User size={16} />
              Nome do Cliente <span className="text-red-500">*</span>
            </label>
            <input 
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Digite seu nome para o pedido"
              className="w-full p-3 bg-white border border-coffee/20 rounded-lg focus:outline-none focus:border-coffee text-coffee"
            />
          </div>

          {/* Min Quantity Rule Banner */}
          {product.minQuantityRule && (
             <div className="bg-pastel-pink/20 border border-pastel-pink/50 rounded-lg p-3 flex gap-3 items-start">
               <Info size={18} className="text-coffee mt-0.5 shrink-0" />
               <p className="text-sm text-coffee font-medium">{product.minQuantityRule}</p>
             </div>
          )}

          {/* Packaging Select (Balas) */}
          {product.packagingOptions && (
             <div>
              <label className="flex items-center gap-2 text-sm font-bold mb-2">
                <Box size={16} />
                Escolha a Embalagem
              </label>
              <select 
                value={selectedPackaging?.label}
                onChange={(e) => setSelectedPackaging(product.packagingOptions?.find(p => p.label === e.target.value))}
                className="w-full p-3 bg-white border border-coffee/20 rounded-lg focus:outline-none focus:border-coffee text-coffee"
              >
                {product.packagingOptions.map(opt => (
                  <option key={opt.label} value={opt.label}>
                    {opt.label} - R$ {opt.price.toFixed(2)}
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* LOGIC SWITCHER */}
          
          {isBolo ? (
            renderCakeSelectors()
          ) : isKit ? (
             <div className="space-y-6">
               {/* 1. Cake Section */}
               {renderCakeSelectors()}
               
               {/* 2. Sweets Section */}
               <div className="space-y-3 pt-4 border-t border-coffee/10">
                  <div className="flex items-center justify-between mb-2">
                     <label className="block text-sm font-bold">Seleção de Doces</label>
                     <span className={`text-xs font-bold px-2 py-1 rounded-full ${totalItemsCount === product.kitTotalSweets ? 'bg-green-100 text-green-700' : 'bg-coffee text-white'}`}>
                        {totalItemsCount} / {product.kitTotalSweets} Selecionados
                     </span>
                  </div>
                  
                  {/* Progress Bar */}
                  <div className="w-full bg-gray-200 rounded-full h-2.5 mb-4">
                    <div 
                      className={`h-2.5 rounded-full transition-all duration-300 ${totalItemsCount === product.kitTotalSweets ? 'bg-green-500' : 'bg-coffee'}`} 
                      style={{ width: `${(totalItemsCount / (product.kitTotalSweets || 1)) * 100}%` }}
                    ></div>
                  </div>

                  <div className="max-h-60 overflow-y-auto pr-1 space-y-2">
                    {product.availableFlavors?.map(flavor => {
                      const qty = flavorQuantities[flavor] || 0;
                      return (
                        <div key={flavor} className="flex items-center justify-between p-2 bg-white border border-coffee/10 rounded-lg text-sm">
                            <span className="font-medium text-coffee flex-1">{flavor}</span>
                            <div className="flex items-center gap-3">
                              <button 
                                onClick={() => handleQuantityChange(flavor, -1)}
                                className={`w-6 h-6 rounded-full flex items-center justify-center transition-colors ${qty > 0 ? 'bg-coffee text-white' : 'bg-gray-100 text-gray-400'}`}
                              >
                                <Minus size={12} />
                              </button>
                              <span className="w-6 text-center font-bold text-coffee">{qty}</span>
                              <button 
                                onClick={() => handleQuantityChange(flavor, 1)}
                                disabled={totalItemsCount >= (product.kitTotalSweets || 0)}
                                className="w-6 h-6 rounded-full bg-coffee text-white flex items-center justify-center hover:bg-coffee-light transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                        </div>
                      )
                    })}
                  </div>
               </div>
             </div>
          ) : useSteppers ? (
            // --- STEPPER LOGIC (Sweets, Bonbons) ---
            <div className="space-y-3">
               <label className="block text-sm font-bold mb-2">Selecione os Sabores</label>
               {product.availableFlavors?.map(flavor => {
                 const qty = flavorQuantities[flavor] || 0;
                 return (
                   <div key={flavor} className="flex items-center justify-between p-3 bg-white border border-coffee/10 rounded-xl shadow-sm">
                      <span className="text-sm font-medium text-coffee flex-1">{flavor}</span>
                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleQuantityChange(flavor, -1)}
                          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${qty > 0 ? 'bg-coffee text-white' : 'bg-gray-100 text-gray-400'}`}
                        >
                          <Minus size={14} />
                        </button>
                        <input 
                          type="text" 
                          readOnly 
                          value={qty} 
                          className="w-10 text-center font-bold text-coffee bg-transparent"
                        />
                         <button 
                          onClick={() => handleQuantityChange(flavor, 1)}
                          className="w-8 h-8 rounded-full bg-coffee text-white flex items-center justify-center hover:bg-coffee-light transition-colors"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                   </div>
                 )
               })}
            </div>

          ) : (
            // --- TEXTAREA LOGIC (Generic) ---
            <div className="space-y-4">
              <label className="flex items-center gap-2 text-sm font-bold mb-2">
                <PenLine size={16} />
                Detalhes do Pedido <span className="text-red-500">*</span>
              </label>
              <textarea
                value={note}
                onChange={(e) => setNote(e.target.value)}
                placeholder="Descreva as quantidades de cada sabor, tema ou detalhes..."
                rows={4}
                className="w-full p-3 bg-white border border-coffee/20 rounded-lg focus:outline-none focus:border-coffee text-coffee resize-none"
              ></textarea>
            </div>
          )}

        </div>

        {/* Footer */}
        <div className="p-4 bg-white border-t border-coffee/10 flex flex-col gap-4 shadow-[0_-5px_15px_rgba(0,0,0,0.05)] z-10 shrink-0">
          
          <div className="flex justify-between items-end">
             <div className="flex flex-col">
                <span className="text-xs text-coffee-light uppercase tracking-wide">
                  {isKit ? 'Valor do Kit' : `Total (${totalItemsCount} un)`}
                </span>
                <span className="text-3xl font-bold text-coffee">R$ {finalPrice.toFixed(2)}</span>
             </div>
             
             <button 
                onClick={handleConfirm}
                disabled={!isValid}
                className="bg-coffee text-white px-8 py-3 rounded-xl font-heading font-bold disabled:opacity-50 disabled:cursor-not-allowed hover:bg-coffee-light transition-colors flex items-center gap-2"
              >
                <Check size={18} />
                {isKit ? 'Confirmar Kit' : 'Adicionar'}
              </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductOptionsModal;