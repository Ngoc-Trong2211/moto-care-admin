export interface Agency {
  id: string;
  name: string;
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
  active?: boolean;
  createdAt?: string;
}

export interface AgencyCreate {
  name: string;
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
}

export interface AgencyUpdate {
  name?: string;
  code?: string;
  address?: string;
  phone?: string;
  email?: string;
}
