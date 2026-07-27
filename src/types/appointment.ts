export type AppointmentStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';

export type Appointment = {
  id: string;
  patientName: string;
  patientPhone: string;
  patientEmail: string;
  reason: string;
  specialty: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  status: AppointmentStatus;
  createdAt: string;
};
