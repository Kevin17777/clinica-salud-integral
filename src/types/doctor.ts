export type Doctor = {
  id: string;
  name: string;
  specialty: string;
  subspecialty?: string;
  experienceYears: number;
  consultationPrice: number;
  oldConsultationPrice?: number;
  rating: number;
  availability: string[];
  hours: string[];
  image: string;
  featured: boolean;
  juntaMedicaId: string;
  gender: 'M' | 'F';
};
