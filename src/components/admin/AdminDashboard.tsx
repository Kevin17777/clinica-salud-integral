import { CalendarDays, Users, Clock, CheckCircle, XCircle } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';

export const AdminDashboard = () => {
  const { appointments, doctors } = useClinic();

  const pending = appointments.filter(a => a.status === 'pending').length;
  const confirmed = appointments.filter(a => a.status === 'confirmed').length;
  const cancelled = appointments.filter(a => a.status === 'cancelled').length;

  const stats = [
    { icon: CalendarDays, value: appointments.length, label: 'Total Citas', color: 'text-clinic-600 bg-clinic-50' },
    { icon: Clock, value: pending, label: 'Pendientes', color: 'text-yellow-600 bg-yellow-50' },
    { icon: CheckCircle, value: confirmed, label: 'Confirmadas', color: 'text-green-600 bg-green-50' },
    { icon: XCircle, value: cancelled, label: 'Canceladas', color: 'text-red-600 bg-red-50' },
    { icon: Users, value: doctors.length, label: 'Médicos', color: 'text-clinic-600 bg-clinic-50' },
  ];

  const recentAppointments = [...appointments].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()).slice(0, 5);

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 mb-8">
        {stats.map((s, i) => (
          <div key={i} className="bg-white rounded-xl p-5 border border-gray-100 shadow-sm">
            <div className={`w-10 h-10 rounded-lg ${s.color} flex items-center justify-center mb-3`}>
              <s.icon size={20} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{s.value}</p>
            <p className="text-sm text-gray-500">{s.label}</p>
          </div>
        ))}
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h2 className="font-semibold text-gray-900 mb-4">Citas Recientes</h2>
        {recentAppointments.length === 0 ? (
          <p className="text-sm text-gray-500">No hay citas registradas aún.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-gray-500">
                  <th className="pb-3 font-medium">Paciente</th>
                  <th className="pb-3 font-medium">Médico</th>
                  <th className="pb-3 font-medium">Fecha</th>
                  <th className="pb-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {recentAppointments.map(a => (
                  <tr key={a.id} className="border-b border-gray-50">
                    <td className="py-3 text-gray-900 font-medium">{a.patientName}</td>
                    <td className="py-3 text-gray-600">{a.doctorName}</td>
                    <td className="py-3 text-gray-600">{a.date} - {a.time}</td>
                    <td className="py-3">
                      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full ${
                        a.status === 'confirmed' ? 'bg-green-50 text-green-700' :
                        a.status === 'pending' ? 'bg-yellow-50 text-yellow-700' :
                        a.status === 'completed' ? 'bg-blue-50 text-blue-700' :
                        'bg-red-50 text-red-700'
                      }`}>
                        {a.status === 'confirmed' ? <CheckCircle size={12} /> :
                         a.status === 'pending' ? <Clock size={12} /> :
                         a.status === 'completed' ? <CheckCircle size={12} /> :
                         <XCircle size={12} />}
                        {a.status === 'pending' ? 'Pendiente' :
                         a.status === 'confirmed' ? 'Confirmada' :
                         a.status === 'completed' ? 'Completada' : 'Cancelada'}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};
