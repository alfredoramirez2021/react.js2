import { Link, useNavigate } from "react-router-dom";
import CartWidget from "./CartWidget";
import { useAuth } from "../context/AuthContext";

function NavBar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/");
  };

  return (
    <nav style={styles.nav}>
      <div style={styles.brand}>
        <Link to="/" style={styles.brandLink}>Mi Tienda React</Link>
      </div>

      <ul style={styles.navList}>
        <li><Link to="/" style={styles.link}>Inicio</Link></li>
        <li><Link to="/productos" style={styles.link}>Productos</Link></li>
        
        {/* Si el usuario está logueado, mostramos el enlace a Administrar */}
        {user && (
          <li>
            <Link to="/admin" style={styles.adminLink}>⚙️ Administrar</Link>
          </li>
        )}
      </ul>

      <div style={styles.actions}>
        {/* Ícono del carrito existente */}
        <CartWidget />

        {/* Lógica condicional de Sesión */}
        {user ? (
          <div style={styles.userBox}>
            <span style={styles.userEmail}>{user.email}</span>
            <button onClick={handleLogout} style={styles.logoutBtn}>
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <Link to="/login" style={styles.loginBtn}>
            Ingresar
          </Link>
        )}
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#1e293b",
    color: "white",
    flexWrap: "wrap",
    gap: "1rem"
  },
  brandLink: {
    color: "white",
    textDecoration: "none",
    fontSize: "1.4rem",
    fontWeight: "bold"
  },
  navList: {
    display: "flex",
    listStyle: "none",
    gap: "1.5rem",
    margin: 0,
    padding: 0,
    alignItems: "center"
  },
  link: {
    color: "#e2e8f0",
    textDecoration: "none",
    fontWeight: "500"
  },
  adminLink: {
    color: "#38bdf8",
    textDecoration: "none",
    fontWeight: "bold"
  },
  actions: {
    display: "flex",
    alignItems: "center",
    gap: "1.2rem"
  },
  userBox: {
    display: "flex",
    alignItems: "center",
    gap: "0.8rem",
    backgroundColor: "#334155",
    padding: "0.4rem 0.8rem",
    borderRadius: "6px"
  },
  userEmail: {
    fontSize: "0.85rem",
    color: "#f8fafc"
  },
  loginBtn: {
    backgroundColor: "#2563eb",
    color: "white",
    padding: "0.5rem 1rem",
    borderRadius: "5px",
    textDecoration: "none",
    fontWeight: "bold",
    fontSize: "0.9rem"
  },
  logoutBtn: {
    backgroundColor: "#ef4444",
    color: "white",
    border: "none",
    padding: "0.4rem 0.7rem",
    borderRadius: "4px",
    cursor: "pointer",
    fontSize: "0.8rem",
    fontWeight: "bold"
  }
};

export default NavBar;
