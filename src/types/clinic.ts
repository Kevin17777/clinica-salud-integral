export type Specialty = {
  id: string;
  name: string;
  description: string;
  icon: string;
  doctorCount: number;
};

export type ClinicInfo = {
  name: string;
  slogan: string;
  history: string;
  phone: string;
  whatsapp: string;
  emergencyPhone: string;
  address: string;
  city: string;
  email: string;
  schedule: {
    weekdays: string;
    saturday: string;
    sunday: string;
  };
  metrics: {
    years: number;
    patients: number;
    specialists: number;
    offices: number;
  };
  insuranceLogos: string[];
};

export type ThemeColor = 'blue' | 'green' | 'teal' | 'violet';

export type SectionVisibility = {
  benefits: boolean;
  insurance: boolean;
  testimonials: boolean;
};

export type ClinicConfig = {
  themeColor: ThemeColor;
  visibleSections: SectionVisibility;
};
