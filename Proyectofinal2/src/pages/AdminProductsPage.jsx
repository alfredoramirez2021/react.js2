import { useEffect, useState } from "react";
import ProductForm from "../components/ProductForm";
import {
  createProduct,
  deleteProduct,
  getProducts,
  updateProduct,
} from "../services/productsService";

export default function AdminProductsPage() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [productToDelete, setProductToDelete] = useState(null);

  const loadProducts = async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (err) {
      setError("No se pudieron cargar los productos desde Firebase.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSaveProduct = async (productData) => {
    try {
      setSubmitting(true);
      setError("");

      if (editingProduct) {
        await updateProduct(editingProduct.id, productData);
        setEditingProduct(null);
      } else {
        await createProduct(productData);
      }

      await loadProducts();
      return true;
    } catch (err) {
      setError("Ocurrió un error al guardar el producto en Firebase.");
      return false;
    } finally {
      setSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!productToDelete) return;

    try {
      setSubmitting(true);
      setError("");
      await deleteProduct(productToDelete.id);
      setProductToDelete(null);
      await loadProducts();
    } catch (err) {
      setError("No se pudo eliminar el producto.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="py-4">
      <h2 className="mb-4">Gestión de Productos</h2>

      {error && (
        <div className="alert alert-danger" role="alert">
          {error}
        </div>
      )}

      <ProductForm
        editingProduct={editingProduct}
        onSubmitProduct={handleSaveProduct}
        onCancelEdit={() => setEditingProduct(null)}
        submitting={submitting}
      />

      {productToDelete && (
        <div className="alert alert-warning d-flex justify-content-between align-items-center">
          <span>
            ¿Seguro que querés eliminar <strong>{productToDelete.title}</strong>?
          </span>
          <div className="d-flex gap-2">
            <button
              className="btn btn-danger btn-sm"
              onClick={handleConfirmDelete}
              disabled={submitting}
            >
              Sí, eliminar
            </button>
            <button
              className="btn btn-outline-secondary btn-sm"
              onClick={() => setProductToDelete(null)}
              disabled={submitting}
            >
              Cancelar
            </button>
          </div>
        </div>
      )}

      {loading ? (
        <p>Cargando productos...</p>
      ) : products.length === 0 ? (
        <p>No hay productos cargados todavía.</p>
      ) : (
        <div className="table-responsive">
          <table className="table align-middle">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Categoría</th>
                <th>Precio</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {products.map((prod) => (
                <tr key={prod.id}>
                  <td>{prod.title}</td>
                  <td>{prod.category || "-"}</td>
                  <td>${Number(prod.price).toFixed(2)}</td>
                  <td className="d-flex gap-2">
                    <button
                      className="btn btn-outline-primary btn-sm"
                      onClick={() => setEditingProduct(prod)}
                    >
                      Editar
                    </button>
                    <button
                      className="btn btn-outline-danger btn-sm"
                      onClick={() => setProductToDelete(prod)}
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}