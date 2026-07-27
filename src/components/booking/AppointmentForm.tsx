import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Check, ArrowLeft, ArrowRight, Calendar, User, Phone, Mail, MessageSquare, HeartPulse, Stethoscope, CheckCircle, Clock, Download } from 'lucide-react';
import { useClinic } from '../../context/ClinicContext';
import { TimeSlotPicker, WeekDayPicker } from './TimeSlotPicker';
import { formatCurrency, createMedicalWhatsAppLink } from '../../utils/formatCurrency';
import { showToast } from '../../utils/toast';

const steps = ['Especialidad', 'Médico', 'Fecha y Hora', 'Tus Datos', 'Confirmación'];

export const AppointmentForm = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { specialties, doctors, addAppointment } = useClinic();

  const [step, setStep] = useState(0);
  const [selectedSpecialty, setSelectedSpecialty] = useState('');
  const [selectedDoctorId, setSelectedDoctorId] = useState('');
  const [selectedDay, setSelectedDay] = useState('');
  const [selectedTime, setSelectedTime] = useState('');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [patientEmail, setPatientEmail] = useState('');
  const [reason, setReason] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [appointmentId, setAppointmentId] = useState('');

  useEffect(() => {
    const docId = searchParams.get('doctor');
    if (docId) {
      const doc = doctors.find(d => d.id === docId);
      if (doc) {
        setSelectedDoctorId(docId);
        setSelectedSpecialty(doc.specialty);
        setStep(1);
      }
    }
  }, [searchParams, doctors]);

  const filteredDoctors = selectedSpecialty
    ? doctors.filter(d => d.specialty === selectedSpecialty)
    : [];

  const selectedDoctor = doctors.find(d => d.id === selectedDoctorId);

  const canNext = () => {
    switch (step) {
      case 0: return !!selectedSpecialty;
      case 1: return !!selectedDoctorId;
      case 2: return !!selectedDay && !!selectedTime;
      case 3: return !!patientName && !!patientPhone && !!patientEmail;
      default: return false;
    }
  };

  const handleNext = () => {
    if (canNext() && step < 4) setStep(s => s + 1);
  };

  const handleBack = () => {
    if (step > 0) setStep(s => s - 1);
  };

  const handleConfirm = () => {
    if (selectedDoctor) {
      const id = `CIT-${Date.now().toString(36)}`;
      const appt = {
        id,
        patientName,
        patientPhone,
        patientEmail,
        reason,
        specialty: selectedSpecialty,
        doctorId: selectedDoctor.id,
        doctorName: selectedDoctor.name,
        date: selectedDay,
        time: selectedTime,
        status: 'pending' as const,
        createdAt: new Date().toISOString(),
      };
      addAppointment(appt);
      setAppointmentId(id);
      setConfirmed(true);
      setStep(4);
      showToast('¡Cita agendada exitosamente!', 'success');
    }
  };

  const handleDownloadSummary = () => {
    const text = `CLÍNICA MÉDICA SALUD INTEGRAL\n\nResumen de Cita:\nID: ${appointmentId}\nPaciente: ${patientName}\nMédico: ${selectedDoctor?.name}\nEspecialidad: ${selectedSpecialty}\nFecha: ${selectedDay} - ${selectedTime}\nMotivo: ${reason || 'No especificado'}\n\nEstado: Pendiente de confirmación`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cita-${appointmentId}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 py-6 lg:py-20">
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex flex-col max-h-[calc(100vh-136px)] lg:max-h-none">
        <div className="bg-gradient-to-r from-clinic-500 to-clinic-700 p-6 lg:p-12 text-white shrink-0">
          <h1 className="text-xl lg:text-3xl font-bold flex items-center gap-3">
            <Calendar size={28} /> Agendar Cita Médica
          </h1>
          <p className="text-white/80 text-sm lg:text-base mt-2 lg:mt-3">Completa los pasos para reservar tu consulta</p>
        </div>

        {!confirmed && (
          <div className="px-6 lg:px-10 pt-4 lg:pt-10 shrink-0">
            <div className="flex items-center w-full mb-4 lg:mb-10">
              {steps.slice(0, 4).flatMap((s, i) => {
                const el = [
                  <div key={`s-${i}`} className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <div className={`w-8 h-8 lg:w-10 lg:h-10 rounded-full flex items-center justify-center text-sm lg:text-base font-bold transition-colors ${
                      i <= step ? 'bg-clinic-500 text-white' : 'bg-gray-100 text-gray-400'
                    }`}>
                      {i < step ? <Check size={14} className="lg:w-[18px] lg:h-[18px]" /> : i + 1}
                    </div>
                    <span className={`text-xs lg:text-base hidden sm:block ${i <= step ? 'text-clinic-700 font-medium' : 'text-gray-400'}`}>{s}</span>
                  </div>
                ];
                if (i < 3) {
                  el.push(<div key={`l-${i}`} className={`flex-1 h-0.5 mx-1 sm:mx-2 ${i < step ? 'bg-clinic-300' : 'bg-gray-200'}`} />);
                }
                return el;
              })}
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto min-h-0 p-5 lg:p-10">
          {step === 0 && (
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
                <Stethoscope size={24} className="text-clinic-500" /> Selecciona una especialidad
              </h2>
              <div className="grid sm:grid-cols-2 gap-5">
                {specialties.map(spec => (
                  <button
                    key={spec.id}
                    onClick={() => { setSelectedSpecialty(spec.name); setSelectedDoctorId(''); setSelectedDay(''); setSelectedTime(''); }}
                    className={`text-left p-6 rounded-xl border-2 transition-all ${
                      selectedSpecialty === spec.name
                        ? 'border-clinic-500 bg-clinic-50'
                        : 'border-gray-100 hover:border-clinic-200 bg-white'
                    }`}
                  >
                    <p className="font-medium text-gray-900 text-lg">{spec.name}</p>
                    <p className="text-sm text-gray-500 mt-2">{spec.doctorCount} médicos disponibles</p>
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 1 && (
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
                <HeartPulse size={24} className="text-clinic-500" /> Selecciona un médico
              </h2>
              {filteredDoctors.length === 0 ? (
                <p className="text-gray-500">No hay médicos disponibles para esta especialidad.</p>
              ) : (
                <div className="space-y-5">
                  {filteredDoctors.map(doc => (
                    <button
                      key={doc.id}
                      onClick={() => { setSelectedDoctorId(doc.id); setSelectedDay(''); setSelectedTime(''); }}
                      className={`w-full text-left p-6 rounded-xl border-2 transition-all ${
                        selectedDoctorId === doc.id
                          ? 'border-clinic-500 bg-clinic-50'
                          : 'border-gray-100 hover:border-clinic-200 bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-medium text-gray-900 text-lg">{doc.name}</p>
                          <p className="text-sm text-gray-500 mt-1">{doc.subspecialty}</p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold text-gray-900 text-lg">{formatCurrency(doc.consultationPrice)}</p>
                          <p className="text-sm text-gray-400">{doc.experienceYears} años exp.</p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          )}

          {step === 2 && selectedDoctor && (
            <div>
              <h2 className="text-xl lg:text-2xl font-semibold text-gray-900 mb-8 flex items-center gap-3">
                <Clock size={24} className="text-clinic-500" /> Selecciona fecha y hora
              </h2>
              <div className="space-y-10">
                <WeekDayPicker
                  days={selectedDoctor.availability}
                  selectedDay={selectedDay}
                  onSelect={d => { setSelectedDay(d); setSelectedTime(''); }}
                />
                {selectedDay && (
                  <TimeSlotPicker
                    hours={selectedDoctor.hours}
                    selectedTime={selectedTime}
                    onSelect={setSelectedTime}
                  />
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div>
              <h2 className="text-lg lg:text-2xl font-semibold text-gray-900 mb-6 flex items-center gap-3">
                <User size={22} className="text-clinic-500" /> Tus datos
              </h2>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Nombre completo *</label>
                  <div className="relative">
                    <User size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                    <input type="text" value={patientName} onChange={e => setPatientName(e.target.value)} placeholder="Ej: Juan Pérez"
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300 bg-gray-50" />
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Teléfono *</label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="tel" value={patientPhone} onChange={e => setPatientPhone(e.target.value)} placeholder="Ej: 7000-1234"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300 bg-gray-50" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Correo electrónico *</label>
                    <div className="relative">
                      <Mail size={18} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" />
                      <input type="email" value={patientEmail} onChange={e => setPatientEmail(e.target.value)} placeholder="correo@ejemplo.com"
                        className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300 bg-gray-50" />
                    </div>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Motivo de consulta</label>
                  <div className="relative">
                    <MessageSquare size={18} className="absolute left-3.5 top-3.5 text-gray-400" />
                    <textarea value={reason} onChange={e => setReason(e.target.value)} rows={2} placeholder="Describe brevemente tu motivo de consulta..."
                      className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-clinic-300 bg-gray-50" />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 4 && confirmed && (
            <div className="text-center py-10">
              <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-8">
                <CheckCircle size={48} className="text-green-600" />
              </div>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">¡Cita Agendada!</h2>
              <p className="text-gray-500 text-lg mb-10">Tu cita ha sido registrada exitosamente.</p>
              <div className="bg-gray-50 rounded-xl p-8 lg:p-10 text-left max-w-md mx-auto mb-10 space-y-4">
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">ID:</span> {appointmentId}</p>
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">Paciente:</span> {patientName}</p>
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">Médico:</span> {selectedDoctor?.name}</p>
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">Especialidad:</span> {selectedSpecialty}</p>
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">Fecha:</span> {selectedDay} a las {selectedTime}</p>
                <p className="text-base text-gray-600"><span className="font-medium text-gray-900">Estado:</span> <span className="text-yellow-600 font-medium">Pendiente de confirmación</span></p>
              </div>
              <div className="flex flex-wrap justify-center gap-5">
                <button onClick={handleDownloadSummary}
                  className="flex items-center gap-2 bg-white border border-gray-200 text-gray-700 px-6 py-3.5 rounded-full text-base font-medium hover:bg-gray-50 transition-colors">
                  <Download size={18} /> Descargar resumen
                </button>
                <a href={createMedicalWhatsAppLink()} target="_blank" rel="noopener noreferrer"
                  className="flex items-center gap-2 bg-green-500 hover:bg-green-600 text-white px-6 py-3.5 rounded-full text-base font-medium transition-colors">
                  Contactar por WhatsApp
                </a>
                <button onClick={() => navigate('/')}
                  className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 text-white px-6 py-3.5 rounded-full text-base font-medium transition-colors">
                  Volver al inicio
                </button>
              </div>
            </div>
          )}

          {step < 4 && !confirmed && (
            <div className="flex justify-between mt-4 lg:mt-12 pt-4 lg:pt-8 border-t border-gray-200">
              <button onClick={handleBack} disabled={step === 0}
                className="flex items-center gap-2 text-base text-gray-500 hover:text-gray-700 disabled:opacity-30 disabled:cursor-not-allowed">
                <ArrowLeft size={18} /> Anterior
              </button>
              {step < 3 ? (
                <button onClick={handleNext} disabled={!canNext()}
                  className="flex items-center gap-2 bg-clinic-500 hover:bg-clinic-600 disabled:bg-gray-300 text-white px-8 py-3.5 rounded-full text-base font-medium transition-colors disabled:cursor-not-allowed">
                  Siguiente <ArrowRight size={18} />
                </button>
              ) : (
                <button onClick={handleConfirm} disabled={!canNext()}
                  className="flex items-center gap-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-300 text-white px-8 py-3.5 rounded-full text-base font-medium transition-colors disabled:cursor-not-allowed">
                  <CheckCircle size={18} /> Confirmar Cita
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
