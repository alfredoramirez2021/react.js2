import { Link } from "react-router-dom";

const Item = ({ producto, product }) => {
  const item = producto || product;
  if (!item) return null;

  const title = item.title || item.nombre || "Producto";
  const price = Number(item.price ?? item.precio ?? 0);
  const displayPrice = Number.isFinite(price) ? price : 0;
  const imageSrc = item.image?.trim() || item.imagen?.trim() || "/assets/img/tpf1.jpg";

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={imageSrc}
        alt={title}
        onError={(e) => {
          e.currentTarget.src = "/assets/img/tpf1.jpg";
        }}
        className="card-img-top"
        style={{ height: "200px", objectFit: "cover" }}
      />

      <div className="card-body d-flex flex-column">
        {item.category && (
          <span className="badge bg-secondary align-self-start mb-2">
            {item.category}
          </span>
        )}
        <h5 className="card-title">{title}</h5>
        <p className="card-text fw-bold text-primary fs-5 mt-auto">
          ${displayPrice.toLocaleString("es-AR")}
        </p>

        <Link to={`/producto/${item.id}`} className="btn btn-primary w-100 mt-2">
          Ver detalle
        </Link>
      </div>
    </div>
  );
};

export default Item;

