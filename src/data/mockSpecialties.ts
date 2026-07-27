import type { Specialty } from '../types/clinic';

export const mockSpecialties: Specialty[] = [
  {
    id: 'medicina-general',
    name: 'Medicina General',
    description: 'Atención primaria integral para toda la familia. Diagnóstico, prevención y tratamiento de enfermedades comunes.',
    icon: 'Stethoscope',
    doctorCount: 4,
  },
  {
    id: 'pediatria',
    name: 'Pediatría',
    description: 'Atención especializada para bebés, niños y adolescentes. Control de crecimiento, vacunación y desarrollo infantil.',
    icon: 'Baby',
    doctorCount: 3,
  },
  {
    id: 'ginecologia',
    name: 'Ginecología y Obstetricia',
    description: 'Salud femenina integral, control prenatal, chequeos ginecológicos y planificación familiar.',
    icon: 'Heart',
    doctorCount: 3,
  },
  {
    id: 'cardiologia',
    name: 'Cardiología',
    description: 'Diagnóstico y tratamiento de enfermedades del corazón y sistema circulatorio con tecnología de punta.',
    icon: 'Activity',
    doctorCount: 2,
  },
  {
    id: 'dermatologia',
    name: 'Dermatología',
    description: 'Cuidado de la piel, diagnóstico de enfermedades cutáneas, tratamientos estéticos y detección de cáncer de piel.',
    icon: 'Droplets',
    doctorCount: 2,
  },
  {
    id: 'odontologia',
    name: 'Odontología',
    description: 'Salud bucal integral: limpiezas, ortodoncia, implantes y estética dental con profesionales certificados.',
    icon: 'Smile',
    doctorCount: 3,
  },
  {
    id: 'traumatologia',
    name: 'Traumatología y Ortopedia',
    description: 'Atención de lesiones del sistema músculo-esquelético, fracturas, deportivas y rehabilitación física.',
    icon: 'Bone',
    doctorCount: 2,
  },
  {
    id: 'nutricion',
    name: 'Nutrición y Dietética',
    description: 'Planes alimenticios personalizados para mejorar tu salud, control de peso y prevención de enfermedades.',
    icon: 'Apple',
    doctorCount: 2,
  },
  {
    id: 'oftalmologia',
    name: 'Oftalmología',
    description: 'Exámenes de la vista, diagnóstico de enfermedades oculares, cirugía refractiva y lentes de contacto.',
    icon: 'Eye',
    doctorCount: 2,
  },
  {
    id: 'psicologia',
    name: 'Psicología Clínica',
    description: 'Atención psicológica profesional para manejo de ansiedad, depresión, estrés y terapia familiar.',
    icon: 'Brain',
    doctorCount: 2,
  },
];
