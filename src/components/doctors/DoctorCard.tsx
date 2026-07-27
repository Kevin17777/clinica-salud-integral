import { useState } from 'react';
import { Star, Award, Calendar, Clock } from 'lucide-react';
import { Link } from 'react-router-dom';
import type { Doctor } from '../../types/doctor';
import { formatCurrency } from '../../utils/formatCurrency';

interface DoctorCardProps {
  doctor: Doctor;
}

export const DoctorCard = ({ doctor }: DoctorCardProps) => {
  const [imgError, setImgError] = useState(false);
  const initials = doctor.name.split(' ').slice(1, 3).map(n => n[0]).join('').toUpperCase() || doctor.name[0];

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-lg transition-all overflow-hidden">
      <div className="flex flex-col sm:flex-row">
        <div className="sm:w-48 h-48 sm:h-auto bg-gradient-to-br from-clinic-400 to-clinic-600 flex items-center justify-center shrink-0">
          {doctor.image && !imgError ? (
            <img src={doctor.image} alt={doctor.name} onError={() => setImgError(true)} className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white shadow-lg object-cover" />
          ) : (
            <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full border-4 border-white bg-white/20 flex items-center justify-center text-white text-4xl font-bold">
              {initials}
            </div>
          )}
        </div>
        <div className="p-8 lg:p-10 flex-1">
          <div className="flex items-start justify-between mb-4">
            <div>
              <div className="flex items-center gap-3">
                <h3 className="font-semibold text-gray-900 text-xl">{doctor.name}</h3>
                {doctor.featured && (
                  <span className="bg-yellow-100 text-yellow-800 text-xs font-medium px-3 py-1 rounded-full flex items-center gap-1.5">
                    <Award size={14} /> Alta demanda
                  </span>
                )}
              </div>
              <p className="text-base text-clinic-600 font-medium mt-1">{doctor.specialty}</p>
              {doctor.subspecialty && <p className="text-sm text-gray-500 mt-1">{doctor.subspecialty}</p>}
            </div>
            <div className="flex items-center gap-1.5">
              <Star size={18} className="text-yellow-400 fill-yellow-400" />
              <span className="text-base font-semibold text-gray-700">{doctor.rating}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-x-8 gap-y-1.5 text-sm text-gray-500 mb-5">
            <span className="flex items-center gap-1.5"><Clock size={16} /> {doctor.experienceYears} años exp.</span>
            <span>Reg: {doctor.juntaMedicaId}</span>
          </div>

          <div className="flex flex-wrap gap-2 mb-5">
            {doctor.availability.slice(0, 4).map(d => (
              <span key={d} className="text-sm bg-clinic-50 text-clinic-700 px-3 py-1.5 rounded-full font-medium">{d}</span>
            ))}
            {doctor.availability.length > 4 && (
              <span className="text-sm bg-gray-100 text-gray-500 px-3 py-1.5 rounded-full">+{doctor.availability.length - 4}</span>
            )}
          </div>

          <div className="flex items-center justify-between pt-5 border-t border-gray-200">
            <div>
              <span className="text-2xl font-bold text-gray-900">{formatCurrency(doctor.consultationPrice)}</span>
              {doctor.oldConsultationPrice && (
                <span className="text-sm text-gray-400 line-through ml-2">{formatCurrency(doctor.oldConsultationPrice)}</span>
              )}
            </div>
            <div className="flex gap-4">
              <Link
                to={`/doctores/${doctor.id}`}
                className="text-sm border border-gray-200 hover:border-clinic-300 text-gray-600 hover:text-clinic-700 px-5 py-2.5 rounded-full font-medium transition-colors"
              >
                Ver Perfil
              </Link>
              <Link
                to={`/agendar?doctor=${doctor.id}`}
                className="text-sm bg-clinic-500 hover:bg-clinic-600 text-white px-5 py-2.5 rounded-full font-medium transition-colors flex items-center gap-1.5"
              >
                <Calendar size={16} /> Agendar
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
