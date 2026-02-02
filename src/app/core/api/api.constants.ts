import { environment } from '../../../environments/environment';

const base = environment.apiUrl;

export const API = {
  auth: {
    login: `${base}/auth/login`,
    refresh: `${base}/auth/refresh`,
    logout: `${base}/auth/logout`,
  },
  users: {
    list: `${base}/user/v1/users`,
    byId: (id: string) => `${base}/user/v1/users/${id}`,
    disable: (id: string) => `${base}/user/v1/users/${id}/disable`,
    changePassword: (id: string) => `${base}/user/v1/users/${id}/change-password`,
  },
  agencies: {
    list: `${base}/agencies`,
    byId: (id: string) => `${base}/agencies/${id}`,
    activate: (id: string) => `${base}/agencies/${id}/activate`,
    deactivate: (id: string) => `${base}/agencies/${id}/deactivate`,
  },
  products: {
    list: `${base}/products`,
    byId: (id: string) => `${base}/products/${id}`,
    vehicle: `${base}/products/vehicle`,
    vehicleById: (id: string) => `${base}/products/vehicle/${id}`,
    accessory: `${base}/products/accessory`,
    accessoryById: (id: string) => `${base}/products/accessory/${id}`,
    energy: `${base}/products/energy`,
    energyById: (id: string) => `${base}/products/energy/${id}`,
  },
  vehicles: {
    list: `${base}/vehicles`,
    byId: (id: string) => `${base}/vehicles/${id}`,
  },
  maintenances: {
    list: `${base}/maintenances`,
    byId: (id: string) => `${base}/maintenances/${id}`,
    byVehicle: (vehicleId: string) => `${base}/maintenances/vehicle/${vehicleId}`,
  },
  maintenanceTypes: {
    list: `${base}/maintenance-types`,
    byId: (id: string) => `${base}/maintenance-types/${id}`,
  },
  maintenanceReminders: {
    list: `${base}/maintenance-reminders`,
    byVehicle: (vehicleId: string) => `${base}/maintenance-reminders/vehicle/${vehicleId}`,
    byId: (id: string) => `${base}/maintenance-reminders/${id}`,
    status: (id: string) => `${base}/maintenance-reminders/${id}/status`,
  },
  appointments: {
    list: `${base}/appointments`,
    byId: (id: string) => `${base}/appointments/${id}`,
    status: (id: string) => `${base}/appointments/${id}/status`,
  },
  orders: {
    list: `${base}/orders`,
    create: `${base}/orders`,
    byId: (id: string) => `${base}/orders/${id}`,
    status: (id: string) => `${base}/orders/${id}/status`,
  },
  promotions: {
    list: `${base}/promotions`,
    byId: (id: string) => `${base}/promotions/${id}`,
  },
  notifications: {
    byUser: (userId: string) => `${base}/notifications/user/${userId}`,
    byId: (id: string) => `${base}/notifications/${id}`,
    markRead: (id: string) => `${base}/notifications/${id}/read`,
  },
  roles: {
    list: `${base}/roles`,
    byId: (id: string) => `${base}/roles/${id}`,
    activate: (id: string) => `${base}/roles/${id}/activate`,
    deactivate: (id: string) => `${base}/roles/${id}/deactivate`,
  },
  permissions: {
    list: `${base}/permissions`,
    byId: (id: string) => `${base}/permissions/${id}`,
  },
  stats: `${base}/stats/dashboard`,
} as const;
