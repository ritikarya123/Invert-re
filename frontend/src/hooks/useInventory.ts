import { useCallback, useEffect, useState } from "react";
import { createItem, fetchItems } from "../services/api";
import type { ApiError, CreateItemRequest, InventoryItem } from "../types/inventory";

interface UseInventoryReturn {
  items: InventoryItem[];
  loading: boolean;
  error: string | null;
  addItem: (data: CreateItemRequest) => Promise<void>;
  addError: ApiError | null;
  addLoading: boolean;
}

export function useInventory(): UseInventoryReturn {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [addError, setAddError] = useState<ApiError | null>(null);
  const [addLoading, setAddLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await fetchItems();
      setItems(data);
    } catch {
      setError("Failed to load inventory. Is the backend running?");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const addItem = useCallback(async (data: CreateItemRequest) => {
    setAddLoading(true);
    setAddError(null);
    try {
      const created = await createItem(data);
      setItems((prev) => [...prev, created]);
    } catch (err) {
      setAddError(err as ApiError);
      throw err;
    } finally {
      setAddLoading(false);
    }
  }, []);

  return { items, loading, error, addItem, addError, addLoading };
}
