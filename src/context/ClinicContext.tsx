import { createContext, useContext, useState, useEffect, type ReactNode } from 'react';
import type { Doctor } from '../types/doctor';
import type { Appointment } from '../types/appointment';
import type { ClinicInfo, ClinicConfig, Specialty } from '../types/clinic';
import {
  getStoredDoctors, saveDoctors,
  getStoredAppointments, saveAppointments,
  getStoredClinicInfo, saveClinicInfo,
  getStoredSpecialties, saveSpecialties,
  getStoredConfig, saveConfig,
  resetDemoData,
} from '../utils/storage';

type ClinicContextType = {
  doctors: Doctor[];
  appointments: Appointment[];
  clinicInfo: ClinicInfo;
  specialties: Specialty[];
  config: ClinicConfig;
  setDoctors: (d: Doctor[]) => void;
  setAppointments: (a: Appointment[]) => void;
  setClinicInfo: (i: ClinicInfo) => void;
  setSpecialties: (s: Specialty[]) => void;
  setConfig: (c: ClinicConfig) => void;
  resetAll: () => void;
  addAppointment: (a: Appointment) => void;
  updateAppointmentStatus: (id: string, status: Appointment['status']) => void;
};

const ClinicContext = createContext<ClinicContextType | null>(null);

export const useClinic = () => {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
};

export const ClinicProvider = ({ children }: { children: ReactNode }) => {
  const [doctors, setDoctorsState] = useState<Doctor[]>(getStoredDoctors);
  const [appointments, setAppointmentsState] = useState<Appointment[]>(getStoredAppointments);
  const [clinicInfo, setClinicInfoState] = useState<ClinicInfo>(getStoredClinicInfo);
  const [specialties, setSpecialtiesState] = useState<Specialty[]>(getStoredSpecialties);
  const [config, setConfigState] = useState<ClinicConfig>(getStoredConfig);

  useEffect(() => { saveDoctors(doctors); }, [doctors]);
  useEffect(() => { saveAppointments(appointments); }, [appointments]);
  useEffect(() => { saveClinicInfo(clinicInfo); }, [clinicInfo]);
  useEffect(() => { saveSpecialties(specialties); }, [specialties]);
  useEffect(() => { saveConfig(config); }, [config]);

  const setDoctors = (d: Doctor[]) => setDoctorsState(d);
  const setAppointments = (a: Appointment[]) => setAppointmentsState(a);
  const setClinicInfo = (i: ClinicInfo) => setClinicInfoState(i);
  const setSpecialties = (s: Specialty[]) => setSpecialtiesState(s);
  const setConfig = (c: ClinicConfig) => setConfigState(c);

  const resetAll = () => {
    resetDemoData();
    setDoctorsState(getStoredDoctors());
    setAppointmentsState(getStoredAppointments());
    setClinicInfoState(getStoredClinicInfo());
    setSpecialtiesState(getStoredSpecialties());
    setConfigState(getStoredConfig());
  };

  const addAppointment = (appt: Appointment) => {
    setAppointmentsState(prev => [...prev, appt]);
  };

  const updateAppointmentStatus = (id: string, status: Appointment['status']) => {
    setAppointmentsState(prev =>
      prev.map(a => (a.id === id ? { ...a, status } : a))
    );
  };

  return (
    <ClinicContext.Provider value={{
      doctors, appointments, clinicInfo, specialties, config,
      setDoctors, setAppointments, setClinicInfo, setSpecialties, setConfig,
      resetAll, addAppointment, updateAppointmentStatus,
    }}>
      {children}
    </ClinicContext.Provider>
  );
};
