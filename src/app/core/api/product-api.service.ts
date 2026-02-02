import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { API } from './api.constants';
import { PageResponse } from '../../shared/models/pagination.model';
import { Product, ProductCreate, ProductUpdate } from '../../shared/models/product.model';

@Injectable({ providedIn: 'root' })
export class ProductApiService {
  private readonly http = inject(HttpClient);

  getProducts(params?: { page?: number; size?: number }): Observable<PageResponse<Product>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Product>>(API.products.list, { params: httpParams });
  }

  getProduct(id: string): Observable<Product> {
    return this.http.get<Product>(API.products.byId(id));
  }

  createProduct(body: ProductCreate): Observable<Product> {
    return this.http.post<Product>(API.products.list, body);
  }

  deleteProduct(id: string): Observable<void> {
    return this.http.delete<void>(API.products.byId(id));
  }

  // Vehicle products
  getVehicleProducts(params?: { page?: number; size?: number }): Observable<PageResponse<Product>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Product>>(API.products.vehicle, { params: httpParams });
  }

  createVehicleProduct(body: ProductCreate): Observable<Product> {
    return this.http.post<Product>(API.products.vehicle, body);
  }

  updateVehicleProduct(id: string, body: ProductUpdate): Observable<Product> {
    return this.http.put<Product>(API.products.vehicleById(id), body);
  }

  deleteVehicleProduct(id: string): Observable<void> {
    return this.http.delete<void>(API.products.vehicleById(id));
  }

  // Accessory products
  getAccessoryProducts(params?: { page?: number; size?: number }): Observable<PageResponse<Product>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Product>>(API.products.accessory, { params: httpParams });
  }

  createAccessoryProduct(body: ProductCreate): Observable<Product> {
    return this.http.post<Product>(API.products.accessory, body);
  }

  updateAccessoryProduct(id: string, body: ProductUpdate): Observable<Product> {
    return this.http.put<Product>(API.products.accessoryById(id), body);
  }

  deleteAccessoryProduct(id: string): Observable<void> {
    return this.http.delete<void>(API.products.accessoryById(id));
  }

  // Energy products
  getEnergyProducts(params?: { page?: number; size?: number }): Observable<PageResponse<Product>> {
    let httpParams = new HttpParams();
    if (params?.page != null) httpParams = httpParams.set('page', params.page);
    if (params?.size != null) httpParams = httpParams.set('size', params.size);
    return this.http.get<PageResponse<Product>>(API.products.energy, { params: httpParams });
  }

  createEnergyProduct(body: ProductCreate): Observable<Product> {
    return this.http.post<Product>(API.products.energy, body);
  }

  updateEnergyProduct(id: string, body: ProductUpdate): Observable<Product> {
    return this.http.put<Product>(API.products.energyById(id), body);
  }

  deleteEnergyProduct(id: string): Observable<void> {
    return this.http.delete<void>(API.products.energyById(id));
  }
}
