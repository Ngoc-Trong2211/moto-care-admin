export interface Order {
  id: string;
  userId?: string;
  status?: string;
  totalAmount?: number;
  items?: OrderItem[];
  createdAt?: string;
}

export interface OrderItem {
  productId?: string;
  quantity?: number;
  price?: number;
}

export interface OrderCreate {
  userId?: string;
  items?: OrderItem[];
}

export interface OrderStatusUpdate {
  status: string;
}
