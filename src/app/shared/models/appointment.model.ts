export interface Appointment {
  id: string;
  userId?: string;
  vehicleId?: string;
  agencyId?: string;
  scheduledAt?: string;
  status?: 'SCHEDULED' | 'CONFIRMED' | 'COMPLETED' | 'CANCELLED' | 'NO_SHOW';
  notes?: string | null;
  createdAt?: string;
}

export interface AppointmentCreate {
  userId?: string;
  vehicleId?: string;
  agencyId?: string;
  scheduledAt?: string;
  notes?: string;
}

export interface AppointmentUpdate {
  userId?: string;
  vehicleId?: string;
  agencyId?: string;
  scheduledAt?: string;
  notes?: string;
}

export interface AppointmentStatusUpdate {
  status: string;
}
