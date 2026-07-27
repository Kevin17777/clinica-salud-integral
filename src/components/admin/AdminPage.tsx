import { useState } from 'react';
import { useClinic } from '../../context/ClinicContext';
import { AdminLayout } from './AdminLayout';
import { AdminDashboard } from './AdminDashboard';
import { AppointmentDashboard } from './AppointmentDashboard';
import { DoctorCrud } from './DoctorCrud';
import { ClinicSettings } from './ClinicSettings';
import { showToast } from '../../utils/toast';
import { Save } from 'lucide-react';

export const AdminPage = () => {
  const [activeTab, setActiveTab] = useState('dashboard');

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <AdminDashboard />;
      case 'appointments': return <AppointmentDashboard />;
      case 'doctors': return <DoctorCrud />;
      case 'specialties': return <SpecialtiesAdmin />;
      case 'settings': return <ClinicSettings />;
      default: return <AdminDashboard />;
    }
  };

  return (
    <AdminLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </AdminLayout>
  );
};

const SpecialtiesAdmin = () => {
  const { specialties: origSpecs, setSpecialties } = useClinic();
  const [local, setLocal] = useState(() => origSpecs.map(s => ({ ...s })));

  const handleSave = () => {
    setSpecialties(local);
    showToast('Especialidades actualizadas', 'success');
  };

  const update = (id: string, field: string, value: string | number) => {
    setLocal(local.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Especialidades</h1>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="pb-3 font-medium">Nombre</th>
                <th className="pb-3 font-medium">Descripción</th>
                <th className="pb-3 font-medium">Médicos</th>
              </tr>
            </thead>
            <tbody>
              {local.map(s => (
                <tr key={s.id} className="border-b border-gray-50">
                  <td className="py-2">
                    <input type="text" value={s.name} onChange={e => update(s.id, 'name', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm" />
                  </td>
                  <td className="py-2">
                    <input type="text" value={s.description} onChange={e => update(s.id, 'description', e.target.value)}
                      className="w-full px-2 py-1.5 rounded-lg border border-gray-200 text-sm" />
                  </td>
                  <td className="py-2">
                    <input type="number" min={0} value={s.doctorCount} onChange={e => update(s.id, 'doctorCount', +e.target.value)}
                      className="w-20 px-2 py-1.5 rounded-lg border border-gray-200 text-sm" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="flex justify-end mt-4 pt-4 border-t border-gray-100">
          <button onClick={handleSave}
            className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-4 py-2 rounded-full text-sm font-medium">
            <Save size={16} /> Guardar Cambios
          </button>
        </div>
      </div>
    </div>
  );
};
