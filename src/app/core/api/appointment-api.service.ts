import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import {
  Appointment,
  AppointmentCreate,
  AppointmentUpdate,
  AppointmentStatusUpdate,
} from '../../shared/models/appointment.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class AppointmentApiService {
  private readonly http = inject(HttpClient);

  getAppointments(params?: { page?: number; size?: number }): Observable<PageResponse<Appointment>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Appointment>>(API.appointments.list, { params: httpParams });
  }

  getAppointment(id: string): Observable<Appointment> {
    return this.http.get<Appointment>(API.appointments.byId(id));
  }

  createAppointment(body: AppointmentCreate): Observable<Appointment> {
    return this.http.post<Appointment>(API.appointments.list, body);
  }

  updateAppointment(id: string, body: AppointmentUpdate): Observable<Appointment> {
    return this.http.put<Appointment>(API.appointments.byId(id), body);
  }

  updateAppointmentStatus(id: string, body: AppointmentStatusUpdate): Observable<Appointment> {
    return this.http.patch<Appointment>(API.appointments.status(id), body);
  }

  deleteAppointment(id: string): Observable<void> {
    return this.http.delete<void>(API.appointments.byId(id));
  }
}
