import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { Promotion, PromotionCreate, PromotionUpdate } from '../../shared/models/promotion.model';
import { PageResponse } from '../../shared/models/pagination.model';

@Injectable({ providedIn: 'root' })
export class PromotionApiService {
  private readonly http = inject(HttpClient);

  getPromotions(params?: { page?: number; size?: number }): Observable<PageResponse<Promotion>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Promotion>>(API.promotions.list, { params: httpParams });
  }

  getPromotion(id: string): Observable<Promotion> {
    return this.http.get<Promotion>(API.promotions.byId(id));
  }

  createPromotion(body: PromotionCreate): Observable<Promotion> {
    return this.http.post<Promotion>(API.promotions.list, body);
  }

  updatePromotion(id: string, body: PromotionUpdate): Observable<Promotion> {
    return this.http.put<Promotion>(API.promotions.byId(id), body);
  }

  deletePromotion(id: string): Observable<void> {
    return this.http.delete<void>(API.promotions.byId(id));
  }
}
