import { Save, RotateCcw, Palette, Eye, Building2, AlertTriangle } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { showToast } from '../../utils/toast';
import type { ThemeColor } from '../../types/clinic';

const themeOptions: { value: ThemeColor; label: string; color: string }[] = [
  { value: 'teal', label: 'Teal Salud', color: 'bg-clinic-500' },
  { value: 'blue', label: 'Azul Médico', color: 'bg-blue-500' },
  { value: 'green', label: 'Verde Quirúrgico', color: 'bg-emerald-500' },
  { value: 'violet', label: 'Violeta Bienestar', color: 'bg-violet-500' },
];

export const ClinicSettings = () => {
  const { clinicInfo, setClinicInfo, config, setConfig, resetAll, specialties, setSpecialties } = useClinic();

  const handleSaveInfo = () => {
    setClinicInfo({ ...clinicInfo });
    showToast('Información de la clínica actualizada', 'success');
  };

  const handleSaveSpecialties = () => {
    setSpecialties([...specialties]);
    showToast('Especialidades actualizadas', 'success');
  };

  const handleReset = () => {
    if (confirm('¿Restablecer todos los datos de fábrica? Se perderán los cambios personalizados.')) {
      resetAll();
      showToast('Datos restablecidos a valores de fábrica', 'success');
    }
  };

  const updateSpecialty = (id: string, field: string, value: string | number) => {
    setSpecialties(specialties.map(s => s.id === id ? { ...s, [field]: value } : s));
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Configuración</h1>

      <div className="space-y-6">
        {/* Información de la clínica */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Building2 size={20} className="text-clinic-500" />
            <h2 className="font-semibold text-gray-900">Información de la Clínica</h2>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Nombre de la Clínica</label>
              <input type="text" value={clinicInfo.name} onChange={e => setClinicInfo({...clinicInfo, name: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Slogan</label>
              <input type="text" value={clinicInfo.slogan} onChange={e => setClinicInfo({...clinicInfo, slogan: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Teléfono</label>
              <input type="text" value={clinicInfo.phone} onChange={e => setClinicInfo({...clinicInfo, phone: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">WhatsApp</label>
              <input type="text" value={clinicInfo.whatsapp} onChange={e => setClinicInfo({...clinicInfo, whatsapp: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Emergencias</label>
              <input type="text" value={clinicInfo.emergencyPhone} onChange={e => setClinicInfo({...clinicInfo, emergencyPhone: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Dirección</label>
              <input type="text" value={clinicInfo.address} onChange={e => setClinicInfo({...clinicInfo, address: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-xs font-medium text-gray-600 mb-1">Historia (Nosotros)</label>
              <textarea rows={3} value={clinicInfo.history} onChange={e => setClinicInfo({...clinicInfo, history: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
          </div>
          <div className="flex justify-end mt-4 pt-4 border-t border-gray-100">
            <button onClick={handleSaveInfo}
              className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              <Save size={16} /> Guardar Cambios
            </button>
          </div>
        </div>

        {/* Especialidades */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Eye size={20} className="text-clinic-500" />
            <h2 className="font-semibold text-gray-900">Especialidades</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 text-left text-gray-500">
                  <th className="pb-2 font-medium">Nombre</th>
                  <th className="pb-2 font-medium">Descripción</th>
                  <th className="pb-2 font-medium">Médicos</th>
                </tr>
              </thead>
              <tbody>
                {specialties.map(s => (
                  <tr key={s.id} className="border-b border-gray-50">
                    <td className="py-2">
                      <input type="text" value={s.name} onChange={e => updateSpecialty(s.id, 'name', e.target.value)}
                        className="w-full px-2 py-1 rounded border border-gray-200 text-sm" />
                    </td>
                    <td className="py-2">
                      <input type="text" value={s.description} onChange={e => updateSpecialty(s.id, 'description', e.target.value)}
                        className="w-full px-2 py-1 rounded border border-gray-200 text-sm" />
                    </td>
                    <td className="py-2">
                      <input type="number" min={0} value={s.doctorCount} onChange={e => updateSpecialty(s.id, 'doctorCount', +e.target.value)}
                        className="w-20 px-2 py-1 rounded border border-gray-200 text-sm" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex justify-end mt-4 pt-4 border-t border-gray-100">
            <button onClick={handleSaveSpecialties}
              className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              <Save size={16} /> Guardar Especialidades
            </button>
          </div>
        </div>

        {/* Configuración visual */}
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <div className="flex items-center gap-2 mb-4">
            <Palette size={20} className="text-clinic-500" />
            <h2 className="font-semibold text-gray-900">Configuración Visual</h2>
          </div>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Color principal del tema</label>
              <div className="flex flex-wrap gap-3">
                {themeOptions.map(t => (
                  <button
                    key={t.value}
                    onClick={() => setConfig({...config, themeColor: t.value})}
                    className={`flex items-center gap-2 px-4 py-2 rounded-xl border-2 text-sm font-medium transition-all ${
                      config.themeColor === t.value
                        ? 'border-gray-900 ring-2 ring-offset-2 ring-gray-300'
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                  >
                    <div className={`w-4 h-4 rounded-full ${t.color}`} />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <label className="block text-sm font-medium text-gray-700 mb-3">Visibilidad de secciones en la Landing</label>
              <div className="space-y-3">
                {(['benefits', 'insurance', 'testimonials'] as const).map(section => (
                  <label key={section} className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-gray-700 capitalize">
                      Sección de {section === 'benefits' ? 'Beneficios' : section === 'insurance' ? 'Aseguradoras' : 'Testimonios'}
                    </span>
                    <button
                      onClick={() => setConfig({
                        ...config,
                        visibleSections: { ...config.visibleSections, [section]: !config.visibleSections[section] }
                      })}
                      className={`relative w-11 h-6 rounded-full transition-colors ${config.visibleSections[section] ? 'bg-clinic-500' : 'bg-gray-300'}`}
                    >
                      <div className={`absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${config.visibleSections[section] ? 'translate-x-5' : ''}`} />
                    </button>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Reset */}
        <div className="bg-red-50 rounded-2xl border border-red-200 p-6">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle size={20} className="text-red-600" />
            <h2 className="font-semibold text-red-800">Restablecer Datos de Fábrica</h2>
          </div>
          <p className="text-sm text-red-600 mb-4">Esto eliminará todos los cambios personalizados y cargará los 24 médicos y especialidades originales.</p>
          <button onClick={handleReset}
            className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
            <RotateCcw size={16} /> Restablecer Datos de Fábrica de la Demo
          </button>
        </div>
      </div>
    </div>
  );
};
