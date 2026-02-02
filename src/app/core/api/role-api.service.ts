import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import {
  Role,
  RoleCreate,
  RoleUpdate,
  Permission,
  PermissionCreate,
  PermissionUpdate,
} from '../../shared/models/role.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class RoleApiService {
  private readonly http = inject(HttpClient);

  getRoles(params?: { page?: number; size?: number }): Observable<PageResponse<Role>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Role>>(API.roles.list, { params: httpParams });
  }

  getRole(id: string): Observable<Role> {
    return this.http.get<Role>(API.roles.byId(id));
  }

  createRole(body: RoleCreate): Observable<Role> {
    return this.http.post<Role>(API.roles.list, body);
  }

  updateRole(id: string, body: RoleUpdate): Observable<Role> {
    return this.http.put<Role>(API.roles.byId(id), body);
  }

  activateRole(id: string): Observable<Role> {
    return this.http.patch<Role>(API.roles.activate(id), {});
  }

  deactivateRole(id: string): Observable<Role> {
    return this.http.patch<Role>(API.roles.deactivate(id), {});
  }

  getPermissions(): Observable<Permission[]> {
    return this.http.get<Permission[]>(API.permissions.list);
  }

  createPermission(body: PermissionCreate): Observable<Permission> {
    return this.http.post<Permission>(API.permissions.list, body);
  }

  updatePermission(id: string, body: PermissionUpdate): Observable<Permission> {
    return this.http.put<Permission>(API.permissions.byId(id), body);
  }

  deletePermission(id: string): Observable<void> {
    return this.http.delete<void>(API.permissions.byId(id));
  }
}
