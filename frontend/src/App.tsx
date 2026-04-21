import { AddItemForm } from "./components/AddItemForm";
import { InventoryTable } from "./components/InventoryTable";
import { useInventory } from "./hooks/useInventory";
import "./index.css";

export default function App() {
  const { items, loading, error, addItem, addError, addLoading } = useInventory();

  return (
    <div className="min-h-screen bg-slate-50 font-sans">
      <header className="border-b border-slate-200 bg-white px-6 py-4 shadow-sm">
        <div className="mx-auto max-w-5xl flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600">
            <svg className="h-4 w-4 text-white" viewBox="0 0 20 20" fill="currentColor">
              <path d="M2 3a1 1 0 00-1 1v1a1 1 0 001 1h16a1 1 0 001-1V4a1 1 0 00-1-1H2zM2 8.5h16v7.5a1 1 0 01-1 1H3a1 1 0 01-1-1V8.5z" />
            </svg>
          </div>
          <div>
            <h1 className="text-base font-bold text-slate-800">BhejDe Inventory</h1>
            <p className="text-xs text-slate-400">Manage your stock in real time</p>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-8 space-y-8">
        <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="mb-4 text-sm font-semibold uppercase tracking-widest text-slate-500">
            Add New Item
          </h2>
          <AddItemForm onAdd={addItem} loading={addLoading} apiError={addError} />
        </section>

        <section>
          <div className="mb-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold uppercase tracking-widest text-slate-500">
              Inventory ({items.length})
            </h2>
          </div>
          <InventoryTable items={items} loading={loading} error={error} />
        </section>
      </main>
    </div>
  );
}
