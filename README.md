# BhejDe Inventory Manager

A full-stack Inventory Items Manager built with **React + TypeScript** (frontend) and **ASP.NET Core 8** (backend).

---

## Project Structure

```
inventory-manager/
├── backend/
│   └── InventoryApi/
│       ├── Controllers/   # ItemsController — GET & POST /api/items
│       ├── Models/        # InventoryItem, CreateItemRequest, StockStatus
│       ├── Services/      # IInventoryService + in-memory InventoryService
│       ├── Program.cs
│       ├── appsettings.json
│       └── InventoryApi.csproj
└── frontend/
    ├── src/
    │   ├── components/    # AddItemForm, InventoryTable, StockBadge
    │   ├── hooks/         # useInventory — data fetching & state
    │   ├── services/      # api.ts — fetch wrappers
    │   ├── types/         # TypeScript interfaces
    │   ├── App.tsx
    │   └── main.tsx
    ├── index.html
    ├── package.json
    ├── tailwind.config.js
    └── vite.config.ts
```

---

## Running the Backend

**Requirements:** [.NET 8 SDK](https://dotnet.microsoft.com/download)

```bash
cd backend/InventoryApi
dotnet run
```

- API base URL: `http://localhost:5000`
- Swagger UI: `http://localhost:5000/swagger`

### Endpoints

| Method | Route        | Description         |
|--------|-------------|---------------------|
| GET    | /api/items  | Fetch all items     |
| POST   | /api/items  | Add a new item      |

---

## Running the Frontend

**Requirements:** [Node.js 18+](https://nodejs.org)

```bash
cd frontend
npm install
npm run dev
```

- App URL: `http://localhost:5173`

> Make sure the backend is running before starting the frontend.

---

## Features

- **List inventory items** fetched from the backend on load
- **Add new items** via a form with client-side and server-side validation
- **Stock status** computed on the backend and returned via API:
  - `Quantity = 0` → Out of Stock (red)
  - `Quantity < 10` → Low Stock (amber)
  - `Quantity ≥ 10` → In Stock (green)
- Loading, error, and empty states handled throughout
- Swagger enabled for API testing

---

## Assumptions & Shortcuts

- **In-memory storage** — data resets when the backend restarts. No database was used as the spec said it was optional.
- **StockStatus computed on the backend** — returned in the API response so the frontend doesn't need to re-derive it.
- **5 seed items** are pre-loaded so the UI shows real data immediately.
- **SKU is auto-uppercased** on the backend for consistency.
- **CORS** is configured to allow `http://localhost:5173` only (Vite's default dev port).
- No authentication — out of scope for this assignment.
