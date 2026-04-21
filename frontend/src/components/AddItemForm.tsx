import { type FormEvent, useState } from "react";
import type { ApiError, CreateItemRequest } from "../types/inventory";

interface Props {
  onAdd: (data: CreateItemRequest) => Promise<void>;
  loading: boolean;
  apiError: ApiError | null;
}

const empty: CreateItemRequest = { name: "", sku: "", quantity: 0 };

export function AddItemForm({ onAdd, loading, apiError }: Props) {
  const [form, setForm] = useState<CreateItemRequest>(empty);
  const [localErrors, setLocalErrors] = useState<Partial<Record<keyof CreateItemRequest, string>>>({});
  const [success, setSuccess] = useState(false);

  function validate(): boolean {
    const errs: typeof localErrors = {};
    if (!form.name.trim()) errs.name = "Name is required.";
    if (!form.sku.trim()) errs.sku = "SKU is required.";
    if (form.quantity < 0) errs.quantity = "Quantity must be 0 or greater.";
    setLocalErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    try {
      await onAdd(form);
      setForm(empty);
      setLocalErrors({});
      setSuccess(true);
      setTimeout(() => setSuccess(false), 2500);
    } catch {
      // error handled by parent via apiError prop
    }
  }

  function field(key: keyof CreateItemRequest) {
    return (e: React.ChangeEvent<HTMLInputElement>) =>
      setForm((prev) => ({
        ...prev,
        [key]: key === "quantity" ? Number(e.target.value) : e.target.value,
      }));
  }

  const serverFieldErrors = apiError?.errors ?? {};

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        {/* Name */}
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-slate-500">
            Item Name
          </label>
          <input
            type="text"
            value={form.name}
            onChange={field("name")}
            placeholder="e.g. Wireless Mouse"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          {(localErrors.name || serverFieldErrors["Name"]?.[0]) && (
            <p className="mt-1 text-xs text-red-500">
              {localErrors.name ?? serverFieldErrors["Name"]?.[0]}
            </p>
          )}
        </div>

        {/* SKU */}
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-slate-500">
            SKU
          </label>
          <input
            type="text"
            value={form.sku}
            onChange={field("sku")}
            placeholder="e.g. WM-001"
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-mono text-slate-800 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          {(localErrors.sku || serverFieldErrors["SKU"]?.[0]) && (
            <p className="mt-1 text-xs text-red-500">
              {localErrors.sku ?? serverFieldErrors["SKU"]?.[0]}
            </p>
          )}
        </div>

        {/* Quantity */}
        <div>
          <label className="mb-1 block text-xs font-semibold uppercase tracking-widest text-slate-500">
            Quantity
          </label>
          <input
            type="number"
            min={0}
            value={form.quantity}
            onChange={field("quantity")}
            className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 shadow-sm outline-none transition focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100"
          />
          {(localErrors.quantity || serverFieldErrors["Quantity"]?.[0]) && (
            <p className="mt-1 text-xs text-red-500">
              {localErrors.quantity ?? serverFieldErrors["Quantity"]?.[0]}
            </p>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 focus:ring-offset-2 disabled:opacity-60"
        >
          {loading ? (
            <>
              <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
              </svg>
              Adding…
            </>
          ) : (
            <>
              <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
                <path d="M10.75 4.75a.75.75 0 00-1.5 0v4.5h-4.5a.75.75 0 000 1.5h4.5v4.5a.75.75 0 001.5 0v-4.5h4.5a.75.75 0 000-1.5h-4.5v-4.5z" />
              </svg>
              Add Item
            </>
          )}
        </button>

        {success && (
          <span className="flex items-center gap-1 text-sm font-medium text-emerald-600">
            <svg className="h-4 w-4" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M16.704 4.153a.75.75 0 01.143 1.052l-8 10.5a.75.75 0 01-1.127.075l-4.5-4.5a.75.75 0 011.06-1.06l3.894 3.893 7.48-9.817a.75.75 0 011.05-.143z" />
            </svg>
            Item added!
          </span>
        )}

        {apiError && !apiError.errors && (
          <span className="text-sm text-red-500">{apiError.title}</span>
        )}
      </div>
    </form>
  );
}
