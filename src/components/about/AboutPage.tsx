import { MapPin, Phone, Mail, Clock, Building2, Users, Heart, Stethoscope, ShieldCheck } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { createMedicalWhatsAppLink } from '../../utils/formatCurrency';

export const AboutPage = () => {
  const { clinicInfo } = useClinic();

  const metrics = [
    { icon: Heart, value: clinicInfo.metrics.years, label: 'Años de servicio', suffix: '+' },
    { icon: Users, value: (clinicInfo.metrics.patients / 1000).toFixed(1), label: 'Pacientes atendidos', suffix: 'K+' },
    { icon: Stethoscope, value: clinicInfo.metrics.specialists, label: 'Especialistas activos', suffix: '' },
    { icon: Building2, value: clinicInfo.metrics.offices, label: 'Consultorios equipados', suffix: '' },
  ];

  return (
    <div>
      <section className="bg-gradient-to-br from-clinic-50 to-white pt-6 pb-4 lg:pt-12 lg:pb-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
            <div>
              <h1 className="text-2xl lg:text-4xl font-bold text-gray-900 mb-3">Sobre {clinicInfo.name}</h1>
              <p className="text-gray-600 leading-relaxed text-sm lg:text-lg mb-6">{clinicInfo.history}</p>
              <div className="grid grid-cols-2 gap-3">
                {metrics.map((m, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 border border-gray-100 shadow-sm">
                    <div className="w-10 h-10 rounded-lg bg-clinic-50 flex items-center justify-center mb-1.5">
                      <m.icon size={20} className="text-clinic-600" />
                    </div>
                    <p className="text-xl font-bold text-gray-900">{m.value}{m.suffix}</p>
                    <p className="text-xs text-gray-500">{m.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative overflow-hidden rounded-t-2xl shadow-xl">
              <div className="aspect-[4/3] flex items-center justify-center"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                <div className="text-center text-white p-6 relative z-10">
                  <Building2 size={44} className="mx-auto mb-2" style={{ filter: 'drop-shadow(0 3px 8px rgba(0,0,0,0.6))' }} />
                  <p className="text-base lg:text-lg font-bold [text-shadow:_0_4px_12px_rgba(0,0,0,0.7)]">Infraestructura moderna</p>
                  <p className="text-white/90 text-sm mt-1 [text-shadow:_0_3px_10px_rgba(0,0,0,0.6)]">32 consultorios completamente equipados</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="pt-4 pb-8 lg:pt-6 lg:pb-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-5">
            <div className="bg-gray-50 rounded-2xl p-5 lg:p-7">
              <h2 className="text-xl lg:text-3xl font-bold text-gray-900 mb-4">Información de Contacto</h2>
              <div className="space-y-2">
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-clinic-100 flex items-center justify-center shrink-0">
                    <MapPin size={18} className="text-clinic-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Dirección</p>
                    <p className="text-base text-gray-600 mt-0.5">{clinicInfo.address}</p>
                    <p className="text-base text-gray-500">{clinicInfo.city}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-clinic-100 flex items-center justify-center shrink-0">
                    <Phone size={18} className="text-clinic-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Teléfonos</p>
                    <p className="text-base text-gray-600 mt-0.5">Conmutador: {clinicInfo.phone}</p>
                    <p className="text-base text-red-600 font-medium">Emergencias: {clinicInfo.emergencyPhone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-clinic-100 flex items-center justify-center shrink-0">
                    <Mail size={18} className="text-clinic-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Correo electrónico</p>
                    <p className="text-base text-gray-600 mt-0.5">{clinicInfo.email}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-clinic-100 flex items-center justify-center shrink-0">
                    <Clock size={18} className="text-clinic-600" />
                  </div>
                  <div>
                    <p className="font-medium text-gray-900">Horarios de atención</p>
                    <p className="text-base text-gray-600 mt-0.5">{clinicInfo.schedule.weekdays}</p>
                    <p className="text-base text-gray-600">{clinicInfo.schedule.saturday}</p>
                    <p className="text-base text-red-600 font-medium">{clinicInfo.schedule.sunday}</p>
                  </div>
                </div>
              </div>
              <a
                href={createMedicalWhatsAppLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-5 py-2.5 rounded-full text-base font-medium transition-colors mt-3"
              >
                Contactar por WhatsApp
              </a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-5 lg:p-7">
              <h2 className="text-xl lg:text-3xl font-bold text-gray-900 mb-3">Aseguradoras Afiliadas</h2>
              <p className="text-base text-gray-600 mb-4">
                Trabajamos con las principales aseguradoras para tu comodidad:
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {clinicInfo.insuranceLogos.map((ins, i) => (
                  <div key={i} className="bg-white rounded-xl p-3 border border-gray-100 text-center hover:shadow-sm transition-shadow">
                    <div className="w-8 h-8 rounded-lg bg-clinic-50 flex items-center justify-center mx-auto mb-1">
                      <ShieldCheck size={18} className="text-clinic-600" />
                    </div>
                    <p className="text-sm font-medium text-gray-700">{ins}</p>
                  </div>
                ))}
              </div>
              <div className="mt-3 p-3 bg-clinic-50 rounded-xl">
                <p className="text-sm text-clinic-800 leading-relaxed">
                  <strong>Nota:</strong> Verifica la cobertura de tu aseguradora directamente con nuestro equipo de admisiones.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-4 bg-white flex items-center justify-center">
        <div className="max-w-5xl mx-auto px-4 w-full">
          <div className="w-full h-px bg-gray-200" />
        </div>
      </div>

      <section className="py-8 lg:py-12 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-xl lg:text-3xl font-bold text-gray-900 mb-5 text-center">Ubicación</h2>
          <div className="aspect-[21/9] rounded-2xl overflow-hidden shadow-lg max-w-4xl mx-auto">
            <iframe
              src="https://www.openstreetmap.org/export/embed.html?bbox=-89.2185%2C13.6929%2C-89.1885%2C13.7129&layer=mapnik&marker=13.7029%2C-89.2035"
              width="100%" height="100%" style={{ border: 0 }}
              allowFullScreen loading="lazy"
              title="Ubicación de la clínica"
            />
          </div>
        </div>
      </section>

      <div className="h-3 bg-white" />
    </div>
  );
};
