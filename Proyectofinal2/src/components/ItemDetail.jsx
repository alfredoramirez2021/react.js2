import { useState } from "react";
import { useCart } from "../context/CartContext.jsx";
import { Link } from "react-router-dom";

const ItemDetail = ({ producto }) => {
  const { addToCart } = useCart();
  const [agregado, setAgregado] = useState(false);

  if (!producto) return null;

  const safeImage = producto.image?.trim() || "/assets/img/tpf1.jpg";
  const numericPrice = Number(producto.price);
  const displayPrice = Number.isFinite(numericPrice) ? numericPrice : 0;

  const handleAgregar = () => {
    addToCart({ ...producto, price: displayPrice }, 1);
    setAgregado(true);
  };

  return (
    <div className="card border-0 shadow p-4">
      <div className="row g-4 align-items-center">
        <div className="col-12 col-md-6">
          <img
            src={safeImage}
            alt={producto.title || "Producto"}
            onError={(e) => {
              e.currentTarget.src = "/assets/img/tpf1.jpg";
            }}
            className="img-fluid rounded shadow-sm"
            style={{ maxHeight: "350px", width: "100%", objectFit: "cover" }}
          />
        </div>
        <div className="col-12 col-md-6">
          {producto.category && (
            <span className="badge bg-secondary mb-2 text-uppercase">
              {producto.category}
            </span>
          )}
          <h2 className="fw-bold">{producto.title}</h2>
          <p className="text-muted fs-5">{producto.description}</p>
          <h3 className="text-primary fw-bold mb-4">${displayPrice}</h3>

          {agregado ? (
            <div className="d-flex gap-2">
              <Link to="/carrito" className="btn btn-success btn-lg flex-grow-1">
                Ir al Carrito
              </Link>
              <Link to="/productos" className="btn btn-outline-primary btn-lg flex-grow-1">
                Seguir Comprando
              </Link>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleAgregar}
              className="btn btn-primary btn-lg w-100"
            >
              Agregar al Carrito
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ItemDetail;