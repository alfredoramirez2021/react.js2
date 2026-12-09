import { useEffect, useMemo, useState } from "react";
import SearchBar from "../components/SearchBar";
import Pagination from "../components/Pagination";
import ItemList from "../components/ItemList";
import { getProducts } from "../services/productsService";

const ITEMS_PER_PAGE = 6;

export default function ProductsPage() {
  const [products, setProducts] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCatalog = async () => {
      try {
        setLoading(true);
        setError("");
        const data = await getProducts();
        setProducts(data);
      } catch (err) {
        setError("No se pudieron cargar los productos.");
      } finally {
        setLoading(false);
      }
    };

    fetchCatalog();
  }, []);

  const filteredProducts = useMemo(() => {
    const query = searchTerm.trim().toLowerCase();
    if (!query) return products;

    return products.filter((product) => {
      const title = (product.title || product.nombre || "").toLowerCase();
      const category = (product.category || product.categoria || "").toLowerCase();
      const description = (
        product.description ||
        product.descripcion ||
        ""
      ).toLowerCase();

      return (
        title.includes(query) ||
        category.includes(query) ||
        description.includes(query)
      );
    });
  }, [products, searchTerm]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / ITEMS_PER_PAGE));

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm]);

  useEffect(() => {
    if (currentPage > totalPages) {
      setCurrentPage(totalPages);
    }
  }, [currentPage, totalPages]);

  const paginatedProducts = useMemo(() => {
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredProducts.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredProducts, currentPage]);

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <section className="mx-auto max-w-6xl px-4 py-6">
      <h2 className="mb-4 text-2xl font-bold text-slate-900">Productos</h2>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      {error && (
        <div
          role="alert"
          className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </div>
      )}

      {loading ? (
        <p className="py-8 text-center text-slate-600">Cargando productos...</p>
      ) : paginatedProducts.length === 0 ? (
        <p className="py-8 text-center text-slate-600">
          No se encontraron productos que coincidan con la búsqueda.
        </p>
      ) : (
        <>
          <ItemList products={paginatedProducts} />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}
    </section>
  );
}