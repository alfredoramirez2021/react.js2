import Navbar from './Navbar';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="bg-light border-bottom py-3 px-4 d-flex justify-content-between align-items-center">
      <div className="d-flex align-items-center gap-3">
        <Link to="/">
          <img 
            src="/assets/img/logptp.jpg" 
            alt="Gunners Diseños Logo" 
            style={{ width: '50px', height: '50px', borderRadius: '50%', objectFit: 'cover' }}
          />
        </Link>
        <h1 className="h4 m-0 text-primary fw-bold">Gunners Diseños</h1>
      </div>
      <Navbar />
    </header>
  );
};

export default Header;