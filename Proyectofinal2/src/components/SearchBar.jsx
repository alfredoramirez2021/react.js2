export default function SearchBar({ searchTerm, onSearchChange }) {
  return (
    <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
      <div className="w-full sm:max-w-md">
        <label htmlFor="product-search" className="sr-only">
          Buscar productos
        </label>
        <input
          id="product-search"
          type="search"
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
          placeholder="Buscar por nombre, categoría o descripción..."
          className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 shadow-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
      </div>

      {searchTerm && (
        <button
          type="button"
          onClick={() => onSearchChange("")}
          className="self-start rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-700 hover:bg-slate-100 sm:self-auto"
        >
          Limpiar búsqueda
        </button>
      )}
    </div>
  );
}