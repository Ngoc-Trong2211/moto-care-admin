import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { Notification } from '../../shared/models/notification.model';

@Injectable({ providedIn: 'root' })
export class NotificationApiService {
  private readonly http = inject(HttpClient);

  getByUser(userId: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(API.notifications.byUser(userId));
  }

  markAsRead(id: string): Observable<Notification> {
    return this.http.patch<Notification>(API.notifications.markRead(id), {});
  }

  delete(id: string): Observable<void> {
    return this.http.delete<void>(API.notifications.byId(id));
  }
}
