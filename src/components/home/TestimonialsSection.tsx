import { Star, Quote } from 'lucide-react';

const testimonials = [
  { name: 'María de Rodríguez', text: 'Excelente atención médica. El Dr. Mendoza es muy profesional y el trato del personal es cálido y humano. Sin duda la mejor clínica de la ciudad.', rating: 5, area: 'Medicina General' },
  { name: 'José Torres', text: 'Llevo a mi hija con la Dra. López desde hace 3 años. La pediatra más dedicada que hemos conocido. Las instalaciones siempre limpias y modernas.', rating: 5, area: 'Pediatría' },
  { name: 'Ana María Cruz', text: 'Gracias a la clínica por su rápida atención en emergencias. Llegué con dolor en el pecho y en minutos estaba siendo atendido por el Dr. Alvarez. Excelente servicio.', rating: 5, area: 'Cardiología' },
];

export const TestimonialsSection = () => {
  return (
    <section className="py-6 lg:py-10 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contenedor del encabezado */}
        <div className="text-center mb-20"> 
          {/* mb-12 genera la separación grande y limpia entre el título y el subtítulo */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 mb-12 tracking-tight">
            Lo que dicen nuestros pacientes
          </h2>
          <p className="text-gray-600 text-lg lg:text-xl max-w-3xl mx-auto leading-relaxed">
            La satisfacción de nuestros pacientes es nuestra mayor recompensa.
          </p>
        </div>
        
        {/* Contenedor de la cuadrícula */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {testimonials.map((t, i) => (
            /* 
              Cambiamos a px-8. Esto le da el margen perfecto a los lados al texto 
              sin apretar el espacio de las estrellas ni cortarlas con el overflow.
            */
            <div key={i} className="bg-gray-50 rounded-[32px] px-8 pt-10 pb-8 relative overflow-hidden">
              
              {/* Icono de comilla de fondo */}
              <Quote size={44} className="text-clinic-200/25 absolute top-5 right-5 z-0" />
              
              <div className="relative z-10 space-y-5">
                
                {/* 
                  Contenedor de estrellas sin márgenes raros que fuercen desbordamientos.
                  Se alinean de forma natural al inicio del texto.
                */}
                <div className="flex gap-1.5 ml-1">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} size={18} className="text-yellow-400 fill-yellow-400 shrink-0" />
                  ))}
                </div>
                
                {/* Texto del testimonio */}
                <p className="text-sm lg:text-base text-gray-600 leading-relaxed font-normal">
                  {t.text}
                </p>
                
                {/* Bloque del perfil inferior */}
                <div className="flex items-center gap-4 pt-5 border-t border-gray-200">
                  <div className="w-11 h-11 rounded-full bg-clinic-200 flex items-center justify-center text-sm font-bold text-clinic-700 shrink-0">
                    {t.name[0]}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-gray-900">{t.name}</p>
                    <p className="text-xs text-gray-500 mt-0.5">{t.area}</p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};