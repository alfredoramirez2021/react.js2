import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { getProductById } from "../services/productsService";
import ItemDetail from "../components/ItemDetail.jsx";

const DetailPage = () => {
  const { id } = useParams();
  const [producto, setProducto] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let active = true;

    async function fetchDetail() {
      try {
        setLoading(true);
        setError(false);
        const encontrado = await getProductById(id);

        if (!active) return;

        if (encontrado) {
          setProducto(encontrado);
        } else {
          setProducto(null);
          setError(true);
        }
      } catch (err) {
        console.error("Error al obtener detalle:", err);
        if (active) {
          setProducto(null);
          setError(true);
        }
      } finally {
        if (active) setLoading(false);
      }
    }

    fetchDetail();
    return () => {
      active = false;
    };
  }, [id]);

  if (loading) {
    return (
      <div className="text-center my-5 py-5">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Cargando...</span>
        </div>
        <h4 className="mt-3">Cargando detalle del producto...</h4>
      </div>
    );
  }

  if (error || !producto) {
    return (
      <div className="text-center my-5 py-5">
        <h3 className="text-danger mb-3">¡Producto no encontrado!</h3>
        <p className="text-muted mb-4">
          No existe un producto registrado con el ID #{id}.
        </p>
        <Link to="/productos" className="btn btn-primary">
          Volver al catálogo
        </Link>
      </div>
    );
  }

  return <ItemDetail key={id} producto={producto} />;
};

export default DetailPage;