import { useState, useEffect } from 'react';
import { Search, Trash2, Edit3, CheckCircle, XCircle, Clock, ChevronDown } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { showToast } from '../../utils/toast';
import { TimeSlotPicker, WeekDayPicker } from '../booking/TimeSlotPicker';
import type { Appointment, AppointmentStatus } from '../../types/appointment';
import type { Doctor } from '../../types/doctor';

const EditModal = ({
  editAppointment, doctors, editDate, editTime,
  setEditDate, setEditTime, onSave, onClose,
}: {
  editAppointment: Appointment;
  doctors: Doctor[];
  editDate: string;
  editTime: string;
  setEditDate: (d: string) => void;
  setEditTime: (t: string) => void;
  onSave: () => void;
  onClose: () => void;
}) => {
  const doctor = doctors.find(d => d.id === editAppointment.doctorId);
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg p-6 lg:p-8" onClick={e => e.stopPropagation()}>
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Reprogramar Cita</h2>
        <div className="mb-4 p-3 bg-gray-50 rounded-xl text-sm text-gray-600">
          <p><span className="font-medium text-gray-900">Paciente:</span> {editAppointment.patientName}</p>
          <p className="mt-1"><span className="font-medium text-gray-900">Médico:</span> {editAppointment.doctorName}</p>
        </div>
        <div className="space-y-6 mb-6 max-h-72 overflow-y-auto">
          {doctor && (
            <>
              <WeekDayPicker
                days={doctor.availability}
                selectedDay={editDate}
                onSelect={d => { setEditDate(d); setEditTime(''); }}
              />
              {editDate && (
                <TimeSlotPicker
                  hours={doctor.hours}
                  selectedTime={editTime}
                  onSelect={setEditTime}
                />
              )}
            </>
          )}
          {!doctor && (
            <p className="text-sm text-gray-500">No se encontraron horarios disponibles para este médico.</p>
          )}
        </div>
        <div className="flex gap-3 justify-end border-t border-gray-200 pt-4">
          <button onClick={onClose}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-100 transition-colors">
            Cancelar
          </button>
          <button onClick={onSave} disabled={!editDate || !editTime}
            className="px-5 py-2.5 rounded-full text-sm font-medium text-white bg-clinic-500 hover:bg-clinic-600 disabled:bg-gray-300 transition-colors disabled:cursor-not-allowed">
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
};

export const AppointmentDashboard = () => {
  const { appointments, setAppointments, updateAppointmentStatus, doctors } = useClinic();
  const [search, setSearch] = useState('');
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const [editAppointment, setEditAppointment] = useState<Appointment | null>(null);
  const [editDate, setEditDate] = useState('');
  const [editTime, setEditTime] = useState('');

  useEffect(() => {
    if (!openDropdown) return;
    const close = () => setOpenDropdown(null);
    document.addEventListener('click', close);
    return () => document.removeEventListener('click', close);
  }, [openDropdown]);

  const filtered = appointments.filter(a =>
    a.patientName.toLowerCase().includes(search.toLowerCase()) ||
    a.doctorName.toLowerCase().includes(search.toLowerCase())
  );

  const handleStatus = (id: string, status: AppointmentStatus) => {
    updateAppointmentStatus(id, status);
    showToast(`Cita ${status === 'confirmed' ? 'confirmada' : status === 'cancelled' ? 'cancelada' : status === 'completed' ? 'completada' : 'actualizada'} exitosamente`, 'success');
  };

  const handleDelete = (id: string) => {
    setAppointments(appointments.filter(a => a.id !== id));
    showToast('Cita eliminada del registro', 'info');
  };

  const openEditModal = (a: Appointment) => {
    setEditAppointment(a);
    setEditDate(a.date);
    setEditTime(a.time);
  };

  const handleEditSave = () => {
    if (!editAppointment) return;
    setAppointments(appointments.map(a =>
      a.id === editAppointment.id ? { ...a, date: editDate, time: editTime } : a
    ));
    setEditAppointment(null);
    showToast('Cambios realizados exitosamente', 'success');
  };

  const statusIcon = (status: AppointmentStatus) => {
    switch (status) {
      case 'confirmed': return <CheckCircle size={14} className="text-green-600" />;
      case 'pending': return <Clock size={14} className="text-yellow-600" />;
      case 'completed': return <CheckCircle size={14} className="text-blue-600" />;
      case 'cancelled': return <XCircle size={14} className="text-red-600" />;
    }
  };

  const statusBadge = (status: AppointmentStatus) => {
    const map: Record<AppointmentStatus, { label: string; classes: string }> = {
      pending: { label: 'Pendiente', classes: 'bg-yellow-50 text-yellow-700 border-yellow-200' },
      confirmed: { label: 'Confirmada', classes: 'bg-green-50 text-green-700 border-green-200' },
      completed: { label: 'Completada', classes: 'bg-blue-50 text-blue-700 border-blue-200' },
      cancelled: { label: 'Cancelada', classes: 'bg-red-50 text-red-700 border-red-200' },
    };
    const m = map[status];
    return (
      <span className={`inline-flex items-center gap-1 text-xs font-medium px-2 py-0.5 rounded-full border ${m.classes}`}>
        {statusIcon(status)} {m.label}
      </span>
    );
  };

  return (
    <div>
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Agenda de Citas</h1>

      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-4 sm:p-6">
        <div className="flex flex-col sm:flex-row justify-between gap-4 mb-6">
          <div className="relative w-full sm:w-72">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="text" placeholder="Buscar por paciente o médico..." value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full pl-9 pr-4 py-2 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300"
            />
          </div>
          <span className="text-sm text-gray-500 self-center">{filtered.length} cita{filtered.length !== 1 ? 's' : ''}</span>
        </div>

        {/* Desktop table */}
        <div className="hidden md:block">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-100 text-left text-gray-500">
                <th className="pb-3 font-medium">Paciente</th>
                <th className="pb-3 font-medium">Médico</th>
                <th className="pb-3 font-medium">Especialidad</th>
                <th className="pb-3 font-medium">Fecha/Hora</th>
                <th className="pb-3 font-medium">Estado</th>
                <th className="pb-3 font-medium">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr><td colSpan={6} className="py-8 text-center text-gray-400">No se encontraron citas</td></tr>
              ) : (
                filtered.map((a, i) => (
                  <tr key={a.id} className="border-b border-gray-50 hover:bg-gray-50/50">
                    <td className="py-3 text-gray-900 font-medium">{a.patientName}</td>
                    <td className="py-3 text-gray-600">{a.doctorName}</td>
                    <td className="py-3 text-gray-500">{a.specialty}</td>
                    <td className="py-3 text-gray-600">{a.date} - {a.time}</td>
                    <td className="py-3">{statusBadge(a.status)}</td>
                    <td className="py-3">
                      <div className="flex items-center gap-1">
                        <button onClick={() => openEditModal(a)}
                          className="p-1.5 rounded-lg hover:bg-blue-50 text-blue-600 transition-colors" title="Reprogramar">
                          <Edit3 size={14} />
                        </button>
                        <div className="relative">
                          <button onClick={(e) => { e.stopPropagation(); setOpenDropdown(openDropdown === a.id ? null : a.id); }}
                            className="p-1.5 rounded-lg hover:bg-clinic-50 text-clinic-600 transition-colors" title="Cambiar estado">
                            <ChevronDown size={14} />
                          </button>
                          {openDropdown === a.id && (
                            <div className={`absolute right-0 ${i >= filtered.length - 2 ? 'bottom-full mb-1' : 'top-full mt-1'} bg-white border border-gray-200 rounded-lg shadow-lg z-10 min-w-36`}>
                              <button onClick={(e) => { e.stopPropagation(); handleStatus(a.id, 'confirmed'); setOpenDropdown(null); }}
                                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-green-700 hover:bg-green-50">Confirmar</button>
                              <button onClick={(e) => { e.stopPropagation(); handleStatus(a.id, 'completed'); setOpenDropdown(null); }}
                                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-blue-700 hover:bg-blue-50">Completada</button>
                              <button onClick={(e) => { e.stopPropagation(); handleStatus(a.id, 'cancelled'); setOpenDropdown(null); }}
                                className="flex items-center gap-2 w-full px-3 py-2 text-xs text-red-700 hover:bg-red-50">Cancelar</button>
                            </div>
                          )}
                        </div>
                        <button onClick={() => handleDelete(a.id)}
                          className="p-1.5 rounded-lg hover:bg-red-50 text-red-500 transition-colors" title="Eliminar">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Mobile cards */}
        <div className="md:hidden space-y-3">
          {filtered.length === 0 ? (
            <p className="text-center text-gray-400 py-8">No se encontraron citas</p>
          ) : (
            filtered.map(a => (
              <div key={a.id} className="bg-gray-50 rounded-xl p-4">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">{a.patientName}</p>
                    <p className="text-xs text-gray-500">{a.doctorName} · {a.specialty}</p>
                  </div>
                  {statusBadge(a.status)}
                </div>
                <p className="text-xs text-gray-600 mb-3">{a.date} a las {a.time}</p>
                {a.reason && <p className="text-xs text-gray-500 mb-3">Motivo: {a.reason}</p>}
                <div className="flex gap-2 border-t border-gray-200 pt-3">
                  <button onClick={() => openEditModal(a)}
                    className="flex items-center gap-1 text-xs text-blue-600 font-medium px-3 py-1.5 rounded-full bg-white border border-blue-200">
                    <Edit3 size={12} /> Reprogramar
                  </button>
                  <button onClick={() => handleStatus(a.id, a.status === 'pending' ? 'confirmed' : 'pending')}
                    className="flex items-center gap-1 text-xs text-clinic-600 font-medium px-3 py-1.5 rounded-full bg-white border border-clinic-200">
                    {a.status === 'pending' ? 'Confirmar' : a.status === 'confirmed' ? 'Completar' : 'Reabrir'}
                  </button>
                  <button onClick={() => handleDelete(a.id)}
                    className="flex items-center gap-1 text-xs text-red-600 font-medium px-3 py-1.5 rounded-full bg-white border border-red-200 ml-auto">
                    <Trash2 size={12} /> Eliminar
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Edit Modal */}
      {editAppointment && (
        <EditModal
          editAppointment={editAppointment}
          doctors={doctors}
          editDate={editDate}
          editTime={editTime}
          setEditDate={setEditDate}
          setEditTime={setEditTime}
          onSave={handleEditSave}
          onClose={() => setEditAppointment(null)}
        />
      )}
    </div>
  );
};
