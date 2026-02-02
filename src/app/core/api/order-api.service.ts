import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { Order, OrderCreate, OrderStatusUpdate } from '../../shared/models/order.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class OrderApiService {
  private readonly http = inject(HttpClient);

  getOrders(params?: { page?: number; size?: number }): Observable<PageResponse<Order>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Order>>(API.orders.list, { params: httpParams });
  }

  createOrder(body: OrderCreate): Observable<Order> {
    return this.http.post<Order>(API.orders.create, body);
  }

  getOrder(id: string): Observable<Order> {
    return this.http.get<Order>(API.orders.byId(id));
  }

  updateOrderStatus(id: string, body: OrderStatusUpdate): Observable<Order> {
    return this.http.patch<Order>(API.orders.status(id), body);
  }
}
