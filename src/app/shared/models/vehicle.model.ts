export interface Vehicle {
  id: string;
  make?: string;
  model?: string;
  year?: number;
  vin?: string;
  licensePlate?: string;
  userId?: string;
  createdAt?: string;
}

export interface VehicleCreate {
  make?: string;
  model?: string;
  year?: number;
  vin?: string;
  licensePlate?: string;
  userId?: string;
}

export interface VehicleUpdate {
  make?: string;
  model?: string;
  year?: number;
  vin?: string;
  licensePlate?: string;
  userId?: string;
}
