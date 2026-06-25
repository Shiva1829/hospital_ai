export type MedicalScanType = 
  | 'heart_disease' 
  | 'liver' 
  | 'lungs' 
  | 'kidney_stone' 
  | 'cancer' 
  | 'brain_tumor' 
  | 'ct_scan' 
  | 'xray' 
  | 'mri';

export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  email: string;
  phone: string;
  experience: number;
  availableDays: string[];
  availableTime: string;
  status: 'active' | 'inactive';
  rating: number;
  avatar: string;
}

export interface Appointment {
  id: string;
  patientName: string;
  patientAge: number;
  patientGender: string;
  doctorId: string;
  doctorName: string;
  date: string;
  time: string;
  reason: string;
  status: 'pending' | 'confirmed' | 'cancelled';
  phone: string;
  email: string;
  createdAt: string;
}

export interface PatientMessage {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  date: string;
}

export interface Prediction {
  id: string;
  patientName: string;
  age: number;
  gender: string;
  type: MedicalScanType;
  image?: string; // base64 representation if uploaded
  stats?: Record<string, string>; // e.g. blood pressure, cholesterol, etc.
  diagnosis: string;
  summary: string;
  recommendations: string[];
  severity: 'low' | 'medium' | 'high' | 'critical';
  confidenceScore: number;
  date: string;
}

export interface DashboardStats {
  totalAppointments: number;
  pendingAppointments: number;
  totalDoctors: number;
  totalPatients: number;
  totalPredictions: number;
}
