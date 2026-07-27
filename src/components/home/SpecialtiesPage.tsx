import { Link } from 'react-router-dom';
import { Heart, Baby, Activity, Stethoscope, Droplets, Smile, Bone, Apple, Eye, Brain, ArrowRight } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import type { LucideIcon } from 'lucide-react';

const iconMap: Record<string, LucideIcon> = {
  Stethoscope, Baby, Heart, Activity, Droplets, Smile, Bone, Apple, Eye, Brain,
};

export const SpecialtiesPage = () => {
  const { specialties, doctors } = useClinic();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-28">
      <div className="text-center mb-20">
        <h1 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6">Nuestras Especialidades</h1>
        <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
          Contamos con un equipo multidisciplinario de especialistas para brindarte atención integral
          en cada etapa de tu vida.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 lg:gap-10">
        {specialties.map(spec => {
          const Icon = iconMap[spec.icon] || Stethoscope;
          const docCount = doctors.filter(d => d.specialty === spec.name).length;
          return (
            <Link
              key={spec.id}
              to={`/doctores?especialidad=${spec.id}`}
              className="group block bg-white rounded-2xl border border-gray-100 shadow-sm p-8 lg:p-10 hover:shadow-lg transition-all last:lg:col-start-2 last:lg:col-end-3"
            >
              <div className="w-16 h-16 rounded-2xl bg-clinic-50 flex items-center justify-center mb-6">
                <Icon size={32} className="text-clinic-600" />
              </div>
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-4">{spec.name}</h2>
              <p className="text-sm text-gray-500 leading-relaxed mb-8">{spec.description}</p>
              <div className="flex items-center justify-between pt-6 border-t border-gray-200">
                <span className="text-sm text-clinic-600 font-medium">{docCount} médicos disponibles</span>
                <span className="flex items-center gap-1 text-sm font-medium text-clinic-600">
                  Ver médicos <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
                </span>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
};
