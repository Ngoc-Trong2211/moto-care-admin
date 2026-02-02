import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import {
  Maintenance,
  MaintenanceCreate,
  MaintenanceUpdate,
  MaintenanceType,
  MaintenanceTypeCreate,
  MaintenanceTypeUpdate,
  MaintenanceReminder,
  MaintenanceReminderCreate,
  MaintenanceReminderUpdate,
} from '../../shared/models/maintenance.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class MaintenanceApiService {
  private readonly http = inject(HttpClient);

  getMaintenances(params?: { page?: number; size?: number }): Observable<PageResponse<Maintenance>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Maintenance>>(API.maintenances.list, { params: httpParams });
  }

  getMaintenancesByVehicle(vehicleId: string): Observable<Maintenance[]> {
    return this.http.get<Maintenance[]>(API.maintenances.byVehicle(vehicleId));
  }

  getMaintenance(id: string): Observable<Maintenance> {
    return this.http.get<Maintenance>(API.maintenances.byId(id));
  }

  createMaintenance(body: MaintenanceCreate): Observable<Maintenance> {
    return this.http.post<Maintenance>(API.maintenances.list, body);
  }

  updateMaintenance(id: string, body: MaintenanceUpdate): Observable<Maintenance> {
    return this.http.put<Maintenance>(API.maintenances.byId(id), body);
  }

  deleteMaintenance(id: string): Observable<void> {
    return this.http.delete<void>(API.maintenances.byId(id));
  }

  // Maintenance types
  getMaintenanceTypes(): Observable<MaintenanceType[]> {
    return this.http.get<MaintenanceType[]>(API.maintenanceTypes.list);
  }

  createMaintenanceType(body: MaintenanceTypeCreate): Observable<MaintenanceType> {
    return this.http.post<MaintenanceType>(API.maintenanceTypes.list, body);
  }

  updateMaintenanceType(id: string, body: MaintenanceTypeUpdate): Observable<MaintenanceType> {
    return this.http.put<MaintenanceType>(API.maintenanceTypes.byId(id), body);
  }

  deleteMaintenanceType(id: string): Observable<void> {
    return this.http.delete<void>(API.maintenanceTypes.byId(id));
  }

  // Maintenance reminders
  getRemindersByVehicle(vehicleId: string): Observable<MaintenanceReminder[]> {
    return this.http.get<MaintenanceReminder[]>(API.maintenanceReminders.byVehicle(vehicleId));
  }

  createReminder(body: MaintenanceReminderCreate): Observable<MaintenanceReminder> {
    return this.http.post<MaintenanceReminder>(API.maintenanceReminders.list, body);
  }

  updateReminderStatus(id: string, status: string): Observable<MaintenanceReminder> {
    return this.http.patch<MaintenanceReminder>(API.maintenanceReminders.status(id), { status });
  }

  deleteReminder(id: string): Observable<void> {
    return this.http.delete<void>(API.maintenanceReminders.byId(id));
  }
}
