import { Link } from 'react-router-dom';
import { Calendar, Shield, Clock, Star, Users, Phone } from 'lucide-react';

export const Hero = () => {
  const stats = [
    { icon: Users, value: '+24', label: 'Especialistas' },
    { icon: Clock, value: '24/7', label: 'Urgencias' },
    { icon: Shield, value: '+12', label: 'Años' },
    { icon: Star, value: '4.8', label: 'Calificación' },
  ];

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-white via-clinic-50 to-white">
      <div className="absolute inset-0 bg-grid-pattern opacity-5" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-4 lg:pt-6 lg:pb-8">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div className="lg:pl-8 relative z-10">
            <div className="inline-flex items-center gap-2 bg-white border border-clinic-200 rounded-full px-5 py-2 text-sm text-clinic-700 mb-6 shadow-sm">
              <Shield size={14} />
              <span>Centro Médico Certificado</span>
            </div>
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-gray-900 leading-[1.1] mb-6">
              Tu salud y la de tu familia{' '}
              <span className="text-clinic-500">en las mejores manos</span>
            </h1>
            <p className="text-lg lg:text-xl text-gray-600 mb-10 max-w-xl leading-relaxed">
              Reserva tu cita médica al instante con especialistas calificados.
              Atención oportuna, instalaciones modernas y convenios con las
              principales aseguradoras.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link
                to="/agendar"
                className="inline-flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-8 py-4 rounded-full text-base font-semibold transition-all shadow-lg hover:shadow-xl"
              >
                <Calendar size={20} />
                Agendar Cita Ahora
              </Link>
              <Link
                to="/especialidades"
                className="inline-flex items-center gap-2 bg-white border-2 border-clinic-300 hover:border-clinic-500 text-clinic-700 hover:text-clinic-600 px-8 py-4 rounded-full text-base font-semibold transition-all shadow-md hover:shadow-lg"
              >
                Ver Especialidades
              </Link>
            </div>
            <div className="flex items-center gap-5 mt-10 text-sm text-gray-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full bg-clinic-200 border-2 border-white flex items-center justify-center text-xs font-semibold text-clinic-700">
                    {['CM', 'ML', 'RA', 'AC'][i - 1]}
                  </div>
                ))}
              </div>
              <span className="text-sm">+4,800 pacientes confían en nosotros</span>
            </div>
          </div>

          <div className="relative -mt-[17px]">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <div className="aspect-[4/3] flex items-center justify-center relative"
                style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80)', backgroundSize: 'cover', backgroundPosition: 'center 30%' }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/10" />
                <div className="text-center p-10 relative z-10">
                  <div className="w-20 h-20 mx-auto bg-white/20 backdrop-blur rounded-full flex items-center justify-center mb-4" style={{ boxShadow: '0 0 0 1px rgba(255,255,255,0.15)' }}>
                    <Shield size={40} className="text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.6)]" />
                  </div>
                  <p className="text-white font-bold text-xl lg:text-2xl [text-shadow:_0_4px_12px_rgba(0,0,0,0.7)]">Compromiso con tu bienestar</p>
                  <p className="text-white/90 text-sm lg:text-base mt-2 [text-shadow:_0_3px_10px_rgba(0,0,0,0.6)]">Atención médica de excelencia</p>
                </div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4">
              <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 border border-gray-50">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center shrink-0">
                  <Phone size={18} className="text-green-600" />
                </div>
                <div>
                  <p className="text-xs text-gray-500">Urgencias 24/7</p>
                  <p className="text-sm font-semibold text-gray-800">(503) 2255-9191</p>
                </div>
              </div>
              <div className="bg-white rounded-2xl shadow-lg p-4 flex items-center gap-3 border border-gray-50">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map(i => (
                    <Star key={i} size={16} className="text-yellow-400 fill-yellow-400" />
                  ))}
                </div>
                <div>
                  <p className="text-xs text-gray-500">Calificación</p>
                  <p className="text-sm font-semibold text-gray-800">4.8 / 5.0</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          {stats.map((stat, i) => (
            <div key={i} className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className="w-14 h-14 rounded-lg bg-clinic-50 flex items-center justify-center shrink-0">
                <stat.icon size={28} className="text-clinic-600" />
              </div>
              <div>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                <p className="text-sm text-gray-500">{stat.label}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
