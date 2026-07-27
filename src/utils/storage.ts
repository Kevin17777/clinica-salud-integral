import type { Doctor } from '../types/doctor';
import type { Appointment } from '../types/appointment';
import type { ClinicInfo, ClinicConfig, Specialty } from '../types/clinic';
import { mockDoctors } from '../data/mockDoctors';
import { mockSpecialties } from '../data/mockSpecialties';
import { mockClinicInfo } from '../data/mockClinicInfo';
import { mockAppointments } from '../data/mockAppointments';

const KEYS = {
  DOCTORS: 'clinica_doctors',
  APPOINTMENTS: 'clinica_appointments',
  CLINIC_INFO: 'clinica_info',
  SPECIALTIES: 'clinica_specialties',
  CONFIG: 'clinica_config',
};

export const getStoredDoctors = (): Doctor[] => {
  const stored = localStorage.getItem(KEYS.DOCTORS);
  if (stored) {
    try { return JSON.parse(stored); }
    catch { return mockDoctors; }
  }
  return mockDoctors;
};

export const saveDoctors = (doctors: Doctor[]): void => {
  localStorage.setItem(KEYS.DOCTORS, JSON.stringify(doctors));
};

export const getStoredAppointments = (): Appointment[] => {
  const stored = localStorage.getItem(KEYS.APPOINTMENTS);
  if (stored) {
    try {
      const parsed: Appointment[] = JSON.parse(stored);
      if (Array.isArray(parsed)) {
        const merged = [...mockAppointments];
        const existingIds = new Set(mockAppointments.map(a => a.id));
        for (const apt of parsed) {
          if (existingIds.has(apt.id)) {
            const idx = merged.findIndex(m => m.id === apt.id);
            if (idx >= 0) merged[idx] = apt;
          } else {
            merged.push(apt);
          }
        }
        return merged;
      }
    } catch { return mockAppointments; }
  }
  return mockAppointments;
};

export const saveAppointments = (appointments: Appointment[]): void => {
  localStorage.setItem(KEYS.APPOINTMENTS, JSON.stringify(appointments));
};

export const getStoredClinicInfo = (): ClinicInfo => {
  const stored = localStorage.getItem(KEYS.CLINIC_INFO);
  if (stored) {
    try { return JSON.parse(stored); }
    catch { return mockClinicInfo; }
  }
  return mockClinicInfo;
};

export const saveClinicInfo = (info: ClinicInfo): void => {
  localStorage.setItem(KEYS.CLINIC_INFO, JSON.stringify(info));
};

export const getStoredSpecialties = (): Specialty[] => {
  const stored = localStorage.getItem(KEYS.SPECIALTIES);
  if (stored) {
    try { return JSON.parse(stored); }
    catch { return mockSpecialties; }
  }
  return mockSpecialties;
};

export const saveSpecialties = (specialties: Specialty[]): void => {
  localStorage.setItem(KEYS.SPECIALTIES, JSON.stringify(specialties));
};

export const getStoredConfig = (): ClinicConfig => {
  const stored = localStorage.getItem(KEYS.CONFIG);
  if (stored) {
    try { return JSON.parse(stored); }
    catch { return defaultConfig; }
  }
  return defaultConfig;
};

export const saveConfig = (config: ClinicConfig): void => {
  localStorage.setItem(KEYS.CONFIG, JSON.stringify(config));
};

export const defaultConfig: ClinicConfig = {
  themeColor: 'teal',
  visibleSections: {
    benefits: true,
    insurance: true,
    testimonials: true,
  },
};

export const resetDemoData = (): void => {
  localStorage.removeItem(KEYS.DOCTORS);
  localStorage.removeItem(KEYS.APPOINTMENTS);
  localStorage.removeItem(KEYS.CLINIC_INFO);
  localStorage.removeItem(KEYS.SPECIALTIES);
  localStorage.removeItem(KEYS.CONFIG);
};

export const getAllStorageData = () => ({
  doctors: getStoredDoctors(),
  appointments: getStoredAppointments(),
  clinicInfo: getStoredClinicInfo(),
  specialties: getStoredSpecialties(),
  config: getStoredConfig(),
});
