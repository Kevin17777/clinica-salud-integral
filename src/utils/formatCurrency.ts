export const formatCurrency = (amount: number): string => {
  return `$${amount.toFixed(2)}`;
};

export const createMedicalWhatsAppLink = (doctorName?: string, specialty?: string): string => {
  const phone = '50378567890';
  let message: string;
  if (doctorName && specialty) {
    message = `Hola, me gustaría solicitar más información sobre los horarios disponibles del ${doctorName} en la especialidad de ${specialty}.`;
  } else {
    message = 'Hola, necesito asistencia técnica o información general sobre los servicios de la clínica.';
  }
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
};
