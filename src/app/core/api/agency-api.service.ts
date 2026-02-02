import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { Agency, AgencyCreate, AgencyUpdate } from '../../shared/models/agency.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class AgencyApiService {
  private readonly http = inject(HttpClient);

  getAgencies(params?: { page?: number; size?: number; sort?: string }): Observable<PageResponse<Agency>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    if (params?.sort) httpParams = httpParams.set('sort', params.sort);
    return this.http.get<PageResponse<Agency>>(API.agencies.list, { params: httpParams });
  }

  getAgency(id: string): Observable<Agency> {
    return this.http.get<Agency>(API.agencies.byId(id));
  }

  createAgency(body: AgencyCreate): Observable<Agency> {
    return this.http.post<Agency>(API.agencies.list, body);
  }

  updateAgency(id: string, body: AgencyUpdate): Observable<Agency> {
    return this.http.put<Agency>(API.agencies.byId(id), body);
  }

  activateAgency(id: string): Observable<Agency> {
    return this.http.patch<Agency>(API.agencies.activate(id), {});
  }

  deactivateAgency(id: string): Observable<Agency> {
    return this.http.patch<Agency>(API.agencies.deactivate(id), {});
  }

  deleteAgency(id: string): Observable<void> {
    return this.http.delete<void>(API.agencies.byId(id));
  }
}
