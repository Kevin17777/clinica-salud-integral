import { Link } from 'react-router-dom';
import { Heart, Baby, Activity, Stethoscope, Droplets, Smile, Bone, Apple, Eye, Brain, ArrowRight } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope, Baby, Heart, Activity, Droplets, Smile, Bone, Apple, Eye, Brain,
};

export const SpecialtiesSection = () => {
  const { specialties } = useClinic();

  return (
    <section className="py-6 lg:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-10">
            Nuestras Especialidades
          </h2>
          <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Contamos con un completo portafolio de especialidades médicas para brindarte
            atención integral en cada etapa de tu vida.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {specialties.slice(0, 10).map(spec => {
            const Icon = iconMap[spec.icon] || Stethoscope;
            return (
              <Link
                key={spec.id}
                to={`/doctores?especialidad=${spec.id}`}
                className="flex gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-lg hover:border-clinic-200 transition-all last:lg:col-start-2 last:lg:col-end-3"
              >
                <div className="w-16 h-16 rounded-xl bg-clinic-50 shrink-0 flex items-center justify-center">
                  <Icon size={32} className="text-clinic-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-gray-900 text-lg mb-2">{spec.name}</h3>
                  <p className="text-sm text-gray-500 leading-relaxed line-clamp-2">{spec.description}</p>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                    <span className="text-sm text-clinic-600 font-medium">{spec.doctorCount} médicos</span>
                    <ArrowRight size={14} className="text-gray-300 group-hover:text-clinic-500 transition-colors shrink-0" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
        <div className="text-center mt-16">
          <Link
            to="/especialidades"
            className="inline-flex items-center gap-2 text-clinic-600 font-semibold text-base hover:text-clinic-700 transition-colors"
          >
            Ver todas las especialidades <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
};
