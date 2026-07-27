import { MessageCircle } from 'lucide-react';
import { createMedicalWhatsAppLink } from '../../utils/formatCurrency';

export const WhatsAppButton = () => {
  return (
    <a
      href={createMedicalWhatsAppLink()}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-30 bg-green-500 hover:bg-green-600 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110"
      aria-label="Contactar por WhatsApp"
    >
      <MessageCircle size={28} />
    </a>
  );
};
