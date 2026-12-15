export type Role = "ADMIN" | "VENDEDOR";

export type MovementType = "ENTRADA" | "SALIDA" | "AJUSTE";

export type PaymentMethod = "EFECTIVO" | "DEBITO" | "TRANSFERENCIA" | "CREDITO";

export interface User {
  id: number;
  name: string;
  role: Role;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  stock: number;
  barcode?: string;
}

export interface StockMovement {
  id: number;
  productId: number;
  type: MovementType;
  quantity: number;
  createdAt: Date;
}

export interface SaleItem {
  productId: number;
  quantity: number;
  unitPrice: number;
}

export interface Sale {
  id: number;
  userId: number;
  items: SaleItem[];
  total: number;
  paymentMethod: PaymentMethod;
  createdAt: Date;
}
