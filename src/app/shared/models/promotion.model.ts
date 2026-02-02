export interface Promotion {
  id: string;
  name: string;
  description?: string;
  code?: string;
  discountType?: 'PERCENTAGE' | 'FIXED';
  discountValue?: number;
  startDate?: string;
  endDate?: string;
  active?: boolean;
  createdAt?: string;
}

export interface PromotionCreate {
  name: string;
  description?: string;
  code?: string;
  discountType?: string;
  discountValue?: number;
  startDate?: string;
  endDate?: string;
}

export interface PromotionUpdate {
  name?: string;
  description?: string;
  code?: string;
  discountType?: string;
  discountValue?: number;
  startDate?: string;
  endDate?: string;
  active?: boolean;
}
