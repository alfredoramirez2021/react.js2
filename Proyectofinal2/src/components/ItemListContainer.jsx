import { useState, useEffect } from 'react';
import ItemList from './ItemList';

const ItemListContainer = () => {
  const [productos, setProductos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/productos.json')
      .then((res) => {
        if (!res.ok) throw new Error('Error al cargar productos');
        return res.json();
      })
      .then((data) => {
        setProductos(data);
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error cargando productos:", err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="text-center my-5"><h3>Cargando catálogo...</h3></div>;
  }

  return (
    <div>
      <h2 className="text-center mb-4 text-primary fw-bold">Nuestros Productos</h2>
      <ItemList productos={productos} />
    </div>
  );
};

export default ItemListContainer;