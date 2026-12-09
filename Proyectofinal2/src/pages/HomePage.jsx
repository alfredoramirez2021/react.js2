import ItemListContainer from '../components/ItemListContainer';

const HomePage = () => {
  return (
    <div>
      <div className="p-5 mb-4 bg-light rounded-3 text-center border shadow-sm">
        <h1 className="display-5 fw-bold text-primary">¡Bienvenidos a Gunners Diseños!</h1>
        <p className="fs-4 text-muted">Transformamos tus ideas en la mejor identidad gráfica y productos personalizados.</p>
      </div>
      <ItemListContainer />
    </div>
  );
};

export default HomePage;