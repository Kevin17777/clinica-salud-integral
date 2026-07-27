import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Heart } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export const Footer = () => {
  const { clinicInfo } = useClinic();

  const quickSpecialties = [
    'Medicina General', 'Pediatría', 'Cardiología',
    'Ginecología', 'Dermatología', 'Odontología',
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-10 lg:pt-24 lg:pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-16">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-clinic-500 flex items-center justify-center">
                <span className="text-white font-bold text-base">SI</span>
              </div>
              <span className="font-semibold text-white text-lg">{clinicInfo.name}</span>
            </div>
            <p className="text-sm text-gray-400 leading-relaxed">{clinicInfo.slogan}</p>
            <div className="flex items-center gap-2 mt-6 text-xs text-gray-500">
              <Heart size={16} className="text-red-400" />
              <span>12 años cuidando tu salud</span>
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Especialidades</h4>
            <ul className="space-y-4">
              {quickSpecialties.map(s => (
                <li key={s}>
                  <Link to="/especialidades" className="text-sm text-gray-400 hover:text-clinic-400 transition-colors">
                    {s}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/especialidades" className="text-sm text-clinic-400 hover:text-clinic-300 transition-colors font-medium">
                  Ver todas →
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Contacto</h4>
            <ul className="space-y-5">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="mt-0.5 shrink-0 text-clinic-400" />
                <span className="text-sm text-gray-400">{clinicInfo.address}, {clinicInfo.city}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="shrink-0 text-clinic-400" />
                <span className="text-sm text-gray-400">{clinicInfo.phone}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="shrink-0 text-clinic-400" />
                <span className="text-sm text-gray-400">{clinicInfo.email}</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold text-lg mb-6">Urgencias 24/7</h4>
            <p className="text-3xl font-bold text-red-400 mb-3">{clinicInfo.emergencyPhone}</p>
            <p className="text-sm text-gray-400 leading-relaxed">Emergencias las 24 horas del día, los 365 días del año.</p>
            <div className="mt-8 pt-8 border-t border-gray-800">
              <Link
                to="/agendar"
                className="inline-flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-6 py-3 rounded-full text-base font-medium transition-colors"
              >
                Agendar Cita
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-10 border-t border-gray-800">
          <p className="text-xs text-gray-500 text-center leading-relaxed">
            © 2026 {clinicInfo.name}. Demo funcional creada exclusivamente para presentación comercial de software de salud.
          </p>
        </div>
      </div>
    </footer>
  );
};
