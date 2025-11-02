import '../assets/styles/Navbar.css';
import { Link } from "react-router-dom";
import { useAuth } from "../context/AutenticacionContext";

const Navbar = () => {
  const { user, logout } = useAuth();

  return (
    <nav className="navbar">
      <div>
        <Link to="/" className="navbar-brand">
          Inicio
        </Link>
      </div>
      <div className="navbar-actions">
        {user ? (
          <>
            <span className="navbar-user-email">
              {user.email}
            </span>
            <button
              onClick={logout}
              className="navbar-btn navbar-btn-secondary"
            >
              Cerrar sesión
            </button>
          </>
        ) : (
          <Link
            to="/login"
            className="navbar-btn navbar-btn-primary"
          >
            Iniciar sesión
          </Link>
        )}
      </div>
    </nav>
  );
};

export default Navbar;