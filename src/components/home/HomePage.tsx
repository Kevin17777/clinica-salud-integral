import { useClinic } from '../../context/ClinicContext';
import { Hero } from './Hero';
import { SpecialtiesSection } from './SpecialtiesSection';
import { FeaturedDoctors } from './FeaturedDoctors';
import { BenefitsSection } from './BenefitsSection';
import { TestimonialsSection } from './TestimonialsSection';

export const HomePage = () => {
  const { config } = useClinic();

  return (
    <div>
      <Hero />
      <SpecialtiesSection />
      <FeaturedDoctors />
      {config.visibleSections.benefits && <BenefitsSection />}
      {config.visibleSections.testimonials && <TestimonialsSection />}
    </div>
  );
};
