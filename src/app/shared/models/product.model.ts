export interface Product {
  id: string;
  name: string;
  description?: string;
  price?: number;
  sku?: string;
  category?: string;
  createdAt?: string;
}

export interface ProductCreate {
  name: string;
  description?: string;
  price?: number;
  sku?: string;
  category?: string;
}

export interface ProductUpdate {
  name?: string;
  description?: string;
  price?: number;
  sku?: string;
  category?: string;
}

export type VehicleProduct = Product & { vehicleType?: string };
export type AccessoryProduct = Product;
export type EnergyProduct = Product;
