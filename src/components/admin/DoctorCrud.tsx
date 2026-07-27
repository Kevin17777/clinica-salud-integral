import { useState } from 'react';
import { Plus, Search, Edit3, Trash2, Star, StarOff, Save, X } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { showToast } from '../../utils/toast';
import { formatCurrency } from '../../utils/formatCurrency';
import type { Doctor } from '../../types/doctor';

export const DoctorCrud = () => {
  const { doctors, specialties, setDoctors } = useClinic();
  const [search, setSearch] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<Partial<Doctor>>({
    name: '', specialty: '', subspecialty: '', experienceYears: 0,
    consultationPrice: 0, rating: 4.0, availability: [],
    hours: ['08:00 AM', '10:00 AM', '02:00 PM'], featured: false,
    juntaMedicaId: '', gender: 'M', image: '',
  });

  const filtered = doctors.filter(d =>
    d.name.toLowerCase().includes(search.toLowerCase()) ||
    d.specialty.toLowerCase().includes(search.toLowerCase())
  );

  const resetForm = () => {
    setForm({
      name: '', specialty: '', subspecialty: '', experienceYears: 0,
      consultationPrice: 0, rating: 4.0, availability: [],
      hours: ['08:00 AM', '10:00 AM', '02:00 PM'], featured: false,
      juntaMedicaId: '', gender: 'M', image: '',
    });
    setEditingId(null);
    setShowForm(false);
  };

  const handleEdit = (doc: Doctor) => {
    setForm(doc);
    setEditingId(doc.id);
    setShowForm(true);
  };

  const handleSave = () => {
    if (!form.name || !form.specialty) {
      showToast('Debes completar nombre y especialidad', 'error');
      return;
    }
    if (editingId) {
      setDoctors(doctors.map(d => d.id === editingId ? { ...d, ...form } as Doctor : d));
      showToast('Médico actualizado exitosamente', 'success');
    } else {
      const newDoc: Doctor = {
        ...form as Doctor,
        id: `doc-${Date.now().toString(36)}`,
        rating: form.rating || 4.0,
        featured: form.featured || false,
        availability: form.availability || [],
        hours: form.hours || ['08:00 AM', '10:00 AM', '02:00 PM'],
        oldConsultationPrice: undefined,
      };
      setDoctors([...doctors, newDoc]);
      showToast('Médico agregado exitosamente', 'success');
    }
    resetForm();
  };

  const handleDelete = (id: string) => {
    if (confirm('¿Eliminar este médico?')) {
      setDoctors(doctors.filter(d => d.id !== id));
      showToast('Médico eliminado', 'info');
    }
  };

  const toggleFeatured = (id: string) => {
    setDoctors(doctors.map(d => d.id === id ? { ...d, featured: !d.featured } : d));
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Gestión de Médicos</h1>
        <button onClick={() => { resetForm(); setShowForm(true); }}
          className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-4 py-2 rounded-full text-sm font-medium transition-colors">
          <Plus size={16} /> Nuevo Médico
        </button>
      </div>

      {showForm && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-semibold text-gray-900">{editingId ? 'Editar Médico' : 'Nuevo Médico'}</h2>
            <button onClick={resetForm} className="p-1.5 rounded-lg hover:bg-gray-100 text-gray-400">
              <X size={18} />
            </button>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Nombre completo *</label>
              <input type="text" value={form.name || ''} onChange={e => setForm({...form, name: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Especialidad *</label>
              <select value={form.specialty || ''} onChange={e => setForm({...form, specialty: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300">
                <option value="">Seleccionar</option>
                {specialties.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Subespecialidad</label>
              <input type="text" value={form.subspecialty || ''} onChange={e => setForm({...form, subspecialty: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Años de experiencia</label>
              <input type="number" min={0} value={form.experienceYears || 0} onChange={e => setForm({...form, experienceYears: +e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Precio consulta ($)</label>
              <input type="number" min={0} step="0.01" value={form.consultationPrice || 0} onChange={e => setForm({...form, consultationPrice: +e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Registro médico (ID)</label>
              <input type="text" value={form.juntaMedicaId || ''} onChange={e => setForm({...form, juntaMedicaId: e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Calificación (0-5)</label>
              <input type="number" min={0} max={5} step="0.1" value={form.rating || 0} onChange={e => setForm({...form, rating: +e.target.value})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-600 mb-1">Género</label>
              <select value={form.gender || 'M'} onChange={e => setForm({...form, gender: e.target.value as 'M' | 'F'})}
                className="w-full px-3 py-2 rounded-lg border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300">
                <option value="M">Masculino</option>
                <option value="F">Femenino</option>
              </select>
            </div>
            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={form.featured || false} onChange={e => setForm({...form, featured: e.target.checked})}
                  className="w-4 h-4 rounded border-gray-300 text-clinic-500 focus:ring-clinic-300" />
                <span className="text-sm text-gray-700">Médico destacado</span>
              </label>
            </div>
          </div>
          <div className="flex justify-end gap-3 mt-6 pt-4 border-t border-gray-100">
            <button onClick={resetForm} className="px-4 py-2 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 border border-gray-200">Cancelar</button>
            <button onClick={handleSave} className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-4 py-2 rounded-full text-sm font-medium">
              <Save size={16} /> {editingId ? 'Actualizar' : 'Guardar Médico'}
            </button>
          </div>
        </div>
      )}

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Buscar médico..." value={search} onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300" />
          </div>
          <span className="text-sm text-gray-500 self-center">{filtered.length} médico{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="pb-3 font-medium">Nombre</th>
                <th className="pb-3 font-medium">Especialidad</th>
                <th className="pb-3 font-medium">Precio</th>
                <th className="pb-3 font-medium">Exp.</th>
                <th className="pb-3 font-medium">Destacado</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map(d => (
                <tr key={d.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                  <td className="py-3 text-gray-900 font-medium">{d.name}</td>
                  <td className="py-3 text-gray-600">{d.specialty}</td>
                  <td className="py-3 text-gray-700 font-medium">{formatCurrency(d.consultationPrice)}</td>
                  <td className="py-3 text-gray-500">{d.experienceYears}a</td>
                  <td className="py-3">
                    <button onClick={() => toggleFeatured(d.id)} className={`p-1 rounded-lg ${d.featured ? 'text-yellow-500' : 'text-gray-300'}`}>
                      {d.featured ? <Star size={16} /> : <StarOff size={16} />}
                    </button>
                  </td>
                  <td className="py-3">
                    <div className="flex items-center gap-1">
                      <button onClick={() => handleEdit(d)} className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600"><Edit3 size={14} /></button>
                      <button onClick={() => handleDelete(d.id)} className="p-1.5 rounded-lg hover:bg-red-50 text-red-500"><Trash2 size={14} /></button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {filtered.map(d => (
            <div key={d.id} className="bg-gray-50 rounded-xl p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <p className="font-semibold text-gray-900 text-sm">{d.name}</p>
                  <p className="text-xs text-gray-500">{d.specialty}</p>
                </div>
                <button onClick={() => toggleFeatured(d.id)} className={d.featured ? 'text-yellow-500' : 'text-gray-300'}>
                  {d.featured ? <Star size={16} /> : <StarOff size={16} />}
                </button>
              </div>
              <div className="flex items-center justify-between text-xs text-gray-500 mb-3">
                <span>{formatCurrency(d.consultationPrice)} · {d.experienceYears}a exp.</span>
                <span>{d.juntaMedicaId}</span>
              </div>
              <div className="flex gap-2">
                <button onClick={() => handleEdit(d)} className="flex items-center gap-1 text-xs text-blue-600 font-medium px-3 py-1.5 rounded-full bg-white border border-blue-200">
                  <Edit3 size={12} /> Editar
                </button>
                <button onClick={() => handleDelete(d.id)} className="flex items-center gap-1 text-xs text-red-600 font-medium px-3 py-1.5 rounded-full bg-white border border-red-200">
                  <Trash2 size={12} /> Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
