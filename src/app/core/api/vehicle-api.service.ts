import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { Vehicle, VehicleCreate, VehicleUpdate } from '../../shared/models/vehicle.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class VehicleApiService {
  private readonly http = inject(HttpClient);

  getVehicles(params?: { page?: number; size?: number }): Observable<PageResponse<Vehicle>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Vehicle>>(API.vehicles.list, { params: httpParams });
  }

  getVehicle(id: string): Observable<Vehicle> {
    return this.http.get<Vehicle>(API.vehicles.byId(id));
  }

  createVehicle(body: VehicleCreate): Observable<Vehicle> {
    return this.http.post<Vehicle>(API.vehicles.list, body);
  }

  updateVehicle(id: string, body: VehicleUpdate): Observable<Vehicle> {
    return this.http.put<Vehicle>(API.vehicles.byId(id), body);
  }

  deleteVehicle(id: string): Observable<void> {
    return this.http.delete<void>(API.vehicles.byId(id));
  }
}
