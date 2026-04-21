export type StockStatus = "OutOfStock" | "LowStock" | "InStock";

export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  quantity: number;
  stockStatus: StockStatus;
}

export interface CreateItemRequest {
  name: string;
  sku: string;
  quantity: number;
}

export interface ApiError {
  title: string;
  errors?: Record<string, string[]>;
}
