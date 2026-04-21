import type { StockStatus } from "../types/inventory";

interface Props {
  status: StockStatus;
}

const config: Record<StockStatus, { label: string; className: string }> = {
  InStock:    { label: "In Stock",    className: "bg-emerald-100 text-emerald-700 ring-emerald-200" },
  LowStock:   { label: "Low Stock",   className: "bg-amber-100 text-amber-700 ring-amber-200"     },
  OutOfStock: { label: "Out of Stock", className: "bg-red-100 text-red-600 ring-red-200"          },
};

export function StockBadge({ status }: Props) {
  const { label, className } = config[status];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${className}`}
    >
      <span className="h-1.5 w-1.5 rounded-full bg-current opacity-70" />
      {label}
    </span>
  );
}
