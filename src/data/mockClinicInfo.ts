import type { ClinicInfo } from '../types/clinic';

export const mockClinicInfo: ClinicInfo = {
  name: 'Clínica Médica Salud Integral',
  slogan: 'Tu salud y la de tu familia en las mejores manos',
  history: 'Somos una institución de salud privada comprometida con ofrecer atención médica integral de la más alta calidad, un trato cálido y diagnósticos certeros, sirviendo a nuestra comunidad local mediante un selecto grupo de especialistas. Desde nuestra fundación, nos hemos dedicado a brindar un servicio de excelencia, combinando experiencia médica con tecnología de vanguardia para garantizar el bienestar de cada paciente que confía en nosotros.',
  phone: '(503) 2255-7878',
  whatsapp: '50378567890',
  emergencyPhone: '(503) 2255-9191',
  address: 'Av. Roosevelt #456, Edificio Médico Salud Integral',
  city: 'San Salvador, El Salvador',
  email: 'info@saludintegral.com.sv',
  schedule: {
    weekdays: 'Lun a Vie: 7:00 AM - 8:00 PM',
    saturday: 'Sáb: 8:00 AM - 5:00 PM',
    sunday: 'Dom: Urgencias 24/7',
  },
  metrics: {
    years: 12,
    patients: 48500,
    specialists: 24,
    offices: 32,
  },
  insuranceLogos: [
    'Seguros Vida',
    'Salud Total',
    'ASSA Seguros',
    'Mapfre Salud',
    'Seguros Davivienda',
    'PALIG',
  ],
};
