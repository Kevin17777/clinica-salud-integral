import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Award, Calendar, ArrowLeft, BadgeCheck } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { formatCurrency, createMedicalWhatsAppLink } from '../../utils/formatCurrency';

export const DoctorProfile = () => {
  const [imgError, setImgError] = useState(false);
  const { id } = useParams();
  const { doctors } = useClinic();
  const doctor = doctors.find(d => d.id === id);

  if (!doctor) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Médico no encontrado</h2>
        <Link to="/doctores" className="text-clinic-600 hover:underline">← Volver al listado</Link>
      </div>
    );
  }

  const initials = doctor.name.split(' ').slice(1).map(n => n[0]).join('').toUpperCase() || doctor.name[0];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-16 lg:py-20">
      <Link to="/doctores" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-clinic-600 mb-10 transition-colors">
        <ArrowLeft size={16} /> Volver al listado
      </Link>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="bg-gradient-to-r from-clinic-500 to-clinic-700 p-10 lg:p-12">
          <div className="flex flex-col sm:flex-row items-center sm:items-end gap-10">
            {doctor.image && !imgError ? (
              <img src={doctor.image} alt={doctor.name} onError={() => setImgError(true)} className="w-36 h-36 rounded-full border-4 border-white shadow-lg object-cover" />
            ) : (
              <div className="w-36 h-36 rounded-full border-4 border-white bg-white/20 flex items-center justify-center text-white text-4xl font-bold">
                {initials}
              </div>
            )}
            <div className="text-center sm:text-left text-white">
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold">{doctor.name}</h1>
              <p className="text-white/80 text-lg mt-2">{doctor.specialty}{doctor.subspecialty ? ` · ${doctor.subspecialty}` : ''}</p>
              <div className="flex items-center justify-center sm:justify-start gap-5 mt-4">
                <div className="flex items-center gap-1.5">
                  <Star size={20} className="fill-yellow-400 text-yellow-400" />
                  <span className="text-lg">{doctor.rating}</span>
                </div>
                <span className="text-white/60">|</span>
                <span className="text-base">{doctor.experienceYears} años de experiencia</span>
              </div>
            </div>
          </div>
        </div>
        <div className="p-10 lg:p-12">
          <div className="grid sm:grid-cols-2 gap-12">
            <div>
              <h3 className="font-semibold text-gray-900 text-xl mb-6 flex items-center gap-2">
                <BadgeCheck size={24} className="text-clinic-500" /> Información profesional
              </h3>
              <div className="space-y-4 text-base text-gray-600">
                <p><span className="font-medium text-gray-700">Registro médico:</span> {doctor.juntaMedicaId}</p>
                <p><span className="font-medium text-gray-700">Especialidad:</span> {doctor.specialty}</p>
                {doctor.subspecialty && <p><span className="font-medium text-gray-700">Subespecialidad:</span> {doctor.subspecialty}</p>}
                <p><span className="font-medium text-gray-700">Experiencia:</span> {doctor.experienceYears} años</p>
                {doctor.featured && (
                  <p className="flex items-center gap-2 text-yellow-700 bg-yellow-50 px-4 py-3 rounded-lg"><Award size={18} /> Médico destacado · Alta demanda</p>
                )}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 text-xl mb-6 flex items-center gap-2">
                <Calendar size={24} className="text-clinic-500" /> Disponibilidad
              </h3>
              <div className="flex flex-wrap gap-3 mb-6">
                {doctor.availability.map(d => (
                  <span key={d} className="text-base bg-green-50 text-green-700 px-4 py-2 rounded-full font-medium border border-green-200">{d}</span>
                ))}
              </div>
              <h4 className="font-medium text-base text-gray-700 mb-4">Horarios disponibles:</h4>
              <div className="flex flex-wrap gap-3">
                {doctor.hours.slice(0, 6).map(h => (
                  <span key={h} className="text-base bg-gray-50 text-gray-600 px-4 py-2 rounded-full border border-gray-200">{h}</span>
                ))}
                {doctor.hours.length > 6 && <span className="text-base bg-gray-50 text-gray-500 px-4 py-2 rounded-full">+{doctor.hours.length - 6}</span>}
              </div>
            </div>
          </div>

          <div className="mt-12 pt-10 border-t border-gray-200 flex flex-col sm:flex-row items-center justify-between gap-8">
            <div className="text-center sm:text-left">
              <p className="text-sm text-gray-500 mb-2">Precio de consulta</p>
              <div className="flex items-center gap-4">
                <span className="text-4xl font-bold text-gray-900">{formatCurrency(doctor.consultationPrice)}</span>
                {doctor.oldConsultationPrice && (
                  <span className="text-lg text-gray-400 line-through">{formatCurrency(doctor.oldConsultationPrice)}</span>
                )}
                {doctor.oldConsultationPrice && (
                  <span className="text-sm bg-green-100 text-green-700 px-4 py-1.5 rounded-full font-medium">Campaña de salud</span>
                )}
              </div>
            </div>
            <div className="flex flex-wrap gap-5">
              <a
                href={createMedicalWhatsAppLink(doctor.name, doctor.specialty)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 border border-green-300 text-green-700 px-6 py-3.5 rounded-full text-base font-medium hover:bg-green-50 transition-colors"
              >
                Consultar vía WhatsApp
              </a>
              <Link
                to={`/agendar?doctor=${doctor.id}`}
                className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-6 py-3.5 rounded-full text-base font-semibold transition-colors"
              >
                <Calendar size={20} /> Agendar Cita
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
