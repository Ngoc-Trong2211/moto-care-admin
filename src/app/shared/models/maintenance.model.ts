export interface Maintenance {
  id: string;
  vehicleId: string;
  maintenanceTypeId?: string;
  description?: string;
  performedAt?: string;
  mileage?: number;
  cost?: number;
  createdAt?: string;
}

export interface MaintenanceCreate {
  vehicleId: string;
  maintenanceTypeId?: string;
  description?: string;
  performedAt?: string;
  mileage?: number;
  cost?: number;
}

export interface MaintenanceUpdate {
  maintenanceTypeId?: string;
  description?: string;
  performedAt?: string;
  mileage?: number;
  cost?: number;
}

export interface MaintenanceType {
  id: string;
  name: string;
  description?: string;
  createdAt?: string;
}

export interface MaintenanceTypeCreate {
  name: string;
  description?: string;
}

export interface MaintenanceTypeUpdate {
  name?: string;
  description?: string;
}

export interface MaintenanceReminder {
  id: string;
  vehicleId: string;
  maintenanceTypeId?: string;
  dueDate?: string;
  dueMileage?: number;
  status?: 'PENDING' | 'COMPLETED' | 'DISMISSED';
  createdAt?: string;
}

export interface MaintenanceReminderCreate {
  vehicleId: string;
  maintenanceTypeId?: string;
  dueDate?: string;
  dueMileage?: number;
}

export interface MaintenanceReminderUpdate {
  dueDate?: string;
  dueMileage?: number;
  status?: string;
}
