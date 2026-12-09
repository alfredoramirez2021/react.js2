import { useState } from 'react';
import { useCart } from '../context/CartContext.jsx';
import { Link } from 'react-router-dom';

const CarritoPage = () => {
  const { cart, removeFromCart, clearCart, totalPrice } = useCart();
  const [compraFinalizada, setCompraFinalizada] = useState(false);

  const handleFinalizarCompra = () => {
    setCompraFinalizada(true);
    clearCart();
  };

  if (compraFinalizada) {
    return (
      <div className="text-center py-5">
        <h2 className="mb-3 text-success fw-bold">¡Compra realizada con éxito!</h2>
        <p className="text-muted mb-4">
          Gracias por tu pedido. Ya vaciamos el carrito para que puedas seguir comprando.
        </p>
        <Link to="/productos" className="btn btn-primary btn-lg">
          Volver a los productos
        </Link>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="text-center py-5">
        <h2 className="mb-3">🛒 Tu carrito está vacío</h2>
        <p className="text-muted mb-4">Parece que aún no has agregado productos.</p>
        <Link to="/productos" className="btn btn-primary btn-lg">
          Ver Productos
        </Link>
      </div>
    );
  }

  return (
    <div className="py-4">
      <h2 className="mb-4 text-primary fw-bold">🛒 Mi Carrito de Compras</h2>
      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Producto</th>
              <th>Precio</th>
              <th>Cantidad</th>
              <th>Subtotal</th>
              <th>Acción</th>
            </tr>
          </thead>
          <tbody>
            {cart.map((item) => {
              const cantidad = Number(item.quantity ?? item.cantidad ?? 1);
              const precio = Number(item.price ?? item.precio ?? 0);
              const subtotal = precio * cantidad;

              return (
                <tr key={item.id}>
                  <td className="d-flex align-items-center gap-3">
                    <img
                      src={item.image || '/assets/img/tpf1.jpg'}
                      alt={item.title || 'Producto'}
                      onError={(e) => {
                        e.currentTarget.src = '/assets/img/tpf1.jpg';
                      }}
                      style={{
                        width: '50px',
                        height: '50px',
                        objectFit: 'cover',
                        borderRadius: '8px',
                      }}
                    />
                    <span className="fw-semibold">{item.title}</span>
                  </td>
                  <td>${precio}</td>
                  <td>{cantidad}</td>
                  <td className="fw-bold">${subtotal}</td>
                  <td>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="btn btn-outline-danger btn-sm"
                    >
                      Eliminar
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="d-flex flex-wrap justify-content-between align-items-center gap-3 mt-4 p-3 bg-light rounded shadow-sm">
        <button onClick={clearCart} className="btn btn-outline-secondary">
          Vaciar Carrito
        </button>
        <div className="d-flex align-items-center gap-4">
          <h4 className="m-0 fw-bold">
            Total: <span className="text-primary">${totalPrice}</span>
          </h4>
          <button
            onClick={handleFinalizarCompra}
            className="btn btn-success btn-lg"
          >
            Finalizar Compra
          </button>
        </div>
      </div>
    </div>
  );
};

export default CarritoPage;