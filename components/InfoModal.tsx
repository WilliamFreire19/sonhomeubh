import React from 'react';
import { X, Clock, AlertCircle, CreditCard, Truck } from 'lucide-react';

interface InfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const InfoModal: React.FC<InfoModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-cream w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-fade-in relative">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-coffee hover:text-red-500 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="bg-pastel-pink p-6 text-center">
          <h2 className="font-script text-4xl text-coffee mb-2">Como Encomendar</h2>
          <p className="font-heading text-sm text-coffee/80">Regras e Informações Importantes</p>
        </div>

        <div className="p-6 space-y-4 font-body text-coffee">
          <div className="flex items-start gap-3">
            <Clock className="shrink-0 mt-1 text-coffee-light" size={20} />
            <p>Pedidos com no mínimo <strong>24h de antecedência</strong>.</p>
          </div>

          <div className="flex items-start gap-3">
            <CreditCard className="shrink-0 mt-1 text-coffee-light" size={20} />
            <p>Confirmação mediante <strong>50% de sinal</strong>.</p>
          </div>

          <div className="flex items-start gap-3">
            <AlertCircle className="shrink-0 mt-1 text-coffee-light" size={20} />
            <p>Cancelamentos somente até <strong>3 dias antes</strong> da data.</p>
          </div>

          <div className="flex items-start gap-3">
            <Truck className="shrink-0 mt-1 text-coffee-light" size={20} />
            <p>
              Retirada no <strong>Bairro Dona Clara</strong> ou Uber Flash (carro) solicitado pelo cliente.
              <span className="block text-xs mt-1 text-red-400">*Não nos responsabilizamos pelo transporte.</span>
            </p>
          </div>
        </div>

        <div className="p-4 bg-white/50 text-center border-t border-coffee/10">
          <button 
            onClick={onClose}
            className="bg-coffee text-white px-8 py-2 rounded-full font-heading text-sm uppercase tracking-wide hover:bg-coffee-light transition-colors"
          >
            Entendi
          </button>
        </div>
      </div>
    </div>
  );
};

export default InfoModal;