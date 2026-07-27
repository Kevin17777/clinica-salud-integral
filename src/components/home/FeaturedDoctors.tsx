import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Star, Award } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { formatCurrency } from '../../utils/formatCurrency';

const DoctorImg = ({ src, name }: { src: string; name: string }) => {
  const [error, setError] = useState(false);
  const initial = name.split(' ')[1]?.[0] || 'D';
  if (error) {
    return <div className="w-28 h-28 rounded-full border-4 border-white bg-white/30 flex items-center justify-center text-white text-3xl font-bold">{initial}</div>;
  }
  return <img src={src} alt={name} onError={() => setError(true)} className="w-28 h-28 rounded-full border-4 border-white shadow-lg object-cover" />;
};

export const FeaturedDoctors = () => {
  const { doctors } = useClinic();
  const featured = doctors.filter(d => d.featured).slice(0, 6);

  return (
    <section className="py-6 lg:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            Equipo Médico Destacado
          </h2>
          <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Conoce a nuestros directores médicos y especialistas con mayor trayectoria,
            seleccionados por su excelencia profesional y humana.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {featured.map(doc => (
            <div key={doc.id} className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all overflow-hidden">
              <div className="relative">
                <div className="h-48 bg-gradient-to-br from-clinic-400 to-clinic-600 flex items-center justify-center">
                  {doc.image ? (
                    <DoctorImg src={doc.image} name={doc.name} />
                  ) : (
                    <div className="w-28 h-28 rounded-full border-4 border-white bg-white/30 flex items-center justify-center text-white text-3xl font-bold">
                      {doc.name.split(' ')[1]?.[0] || 'D'}
                    </div>
                  )}
                </div>
                <div className="absolute top-4 right-4 bg-yellow-400 text-yellow-900 text-xs font-bold px-3 py-1.5 rounded-full flex items-center gap-1.5">
                  <Award size={14} /> Destacado
                </div>
              </div>
              <div className="p-8">
                <h3 className="font-semibold text-gray-900 text-xl mb-2">{doc.name}</h3>
                <p className="text-sm text-clinic-600 font-medium">{doc.specialty}</p>
                {doc.subspecialty && (
                  <p className="text-sm text-gray-500 mt-1">{doc.subspecialty}</p>
                )}
                <div className="flex items-center gap-4 mt-5">
                  <div className="flex items-center gap-1.5">
                    <Star size={18} className="text-yellow-400 fill-yellow-400" />
                    <span className="text-base font-semibold text-gray-700">{doc.rating}</span>
                  </div>
                  <span className="text-gray-300">|</span>
                  <span className="text-sm text-gray-500">{doc.experienceYears} años de exp.</span>
                </div>
                <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
                  <div>
                    <span className="text-2xl font-bold text-gray-900">{formatCurrency(doc.consultationPrice)}</span>
                    {doc.oldConsultationPrice && (
                      <span className="text-sm text-gray-400 line-through ml-2">{formatCurrency(doc.oldConsultationPrice)}</span>
                    )}
                  </div>
                  <Link
                    to={`/agendar?doctor=${doc.id}`}
                    className="text-sm bg-clinic-500 hover:bg-clinic-600 text-white px-6 py-2.5 rounded-full font-medium transition-colors"
                  >
                    Agendar cita
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-16">
          <Link
            to="/doctores"
            className="inline-flex items-center gap-2 bg-white border-2 border-clinic-200 hover:border-clinic-300 text-clinic-700 px-8 py-3.5 rounded-full text-base font-semibold transition-all"
          >
            Ver todo el personal médico <span className="text-clinic-500">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
};
