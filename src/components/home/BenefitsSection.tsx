import { Calendar, Award, Building2, ShieldCheck, Bell, Car } from 'lucide-react';

const benefits = [
  { icon: Calendar, title: 'Agendamiento en línea', desc: 'Reserva tu cita desde cualquier dispositivo sin filas ni esperas.' },
  { icon: Award, title: 'Médicos Certificados', desc: 'Especialistas con formación continua y amplia experiencia clínica.' },
  { icon: Building2, title: 'Instalaciones Modernas', desc: 'Equipamiento de última generación y ambientes confortables.' },
  { icon: ShieldCheck, title: 'Aseguradoras Afiliadas', desc: 'Convenios con las principales compañías de seguros del país.' },
  { icon: Bell, title: 'Recordatorios Automáticos', desc: 'Te notificamos tu cita vía WhatsApp para que no la olvides.' },
  { icon: Car, title: 'Parqueo Propio', desc: 'Estacionamiento seguro y gratuito para todos nuestros pacientes.' },
];

export const BenefitsSection = () => {
  return (
    <section className="py-6 lg:py-10 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-6">
            ¿Por qué elegirnos?
          </h2>
          <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            Más que un centro médico, somos tu aliado en el cuidado de la salud.
            Te ofrecemos una experiencia de atención integral y humana.
          </p>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {benefits.map((b, i) => (
            <div key={i} className="flex gap-6 p-8 bg-white rounded-2xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
              <div className="w-16 h-16 rounded-2xl bg-clinic-50 flex items-center justify-center shrink-0">
                <b.icon size={32} className="text-clinic-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-3">{b.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
