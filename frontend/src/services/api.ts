import type { CreateItemRequest, InventoryItem } from "../types/inventory";

const BASE_URL = "http://localhost:5000/api";

async function handleResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    const body = await res.json().catch(() => ({ title: "Unknown error" }));
    throw body;
  }
  return res.json() as Promise<T>;
}

export async function fetchItems(): Promise<InventoryItem[]> {
  const res = await fetch(`${BASE_URL}/items`);
  return handleResponse<InventoryItem[]>(res);
}

export async function createItem(data: CreateItemRequest): Promise<InventoryItem> {
  const res = await fetch(`${BASE_URL}/items`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  return handleResponse<InventoryItem>(res);
}
