import { Link } from "react-router-dom";
import { useCart } from "../context/CartContext";

export default function CartWidget() {
  const { totalItems } = useCart();

  return (
    <Link
      to="/carrito"
      aria-label="Ir al carrito de compras"
      className="relative inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
    >
      <span aria-hidden="true">🛒</span>
      <span>Carrito</span>
      {totalItems > 0 && (
        <span className="rounded-full bg-blue-600 px-2 py-0.5 text-xs font-bold text-white">
          {totalItems}
        </span>
      )}
    </Link>
  );
}