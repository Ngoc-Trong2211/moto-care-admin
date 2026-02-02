import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { User, UserCreate, UserUpdate } from '../../shared/models/user.model';
import { ChangePasswordRequest } from '../../shared/models/user.model';

@Injectable({ providedIn: 'root' })
export class UserApiService {
  private readonly http = inject(HttpClient);

  getUsers(params?: { page?: number; size?: number }): Observable<User[]> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<User[]>(API.users.list, { params: httpParams });
  }

  getUser(id: string): Observable<User> {
    return this.http.get<User>(API.users.byId(id));
  }

  createUser(body: UserCreate): Observable<User> {
    return this.http.post<User>(API.users.list, body);
  }

  updateUser(id: string, body: UserUpdate): Observable<User> {
    return this.http.put<User>(API.users.byId(id), body);
  }

  disableUser(id: string): Observable<void> {
    return this.http.post<void>(API.users.disable(id), {});
  }

  changePassword(id: string, body: ChangePasswordRequest): Observable<void> {
    return this.http.post<void>(API.users.changePassword(id), body);
  }
}
