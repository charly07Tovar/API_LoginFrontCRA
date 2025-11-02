import { useAuth } from "../context/AutenticacionContext";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

import '../assets/styles/Home.css';
import { Link } from "react-router-dom";

const HomePage = () => {
  const { user } = useAuth();

  return (
    <div className="home-container">
      {user && <Sidebar />}
      
      <div className={`home-content ${user ? 'with-sidebar' : ''}`}>
        <div className="home-hero">
          <h1 className="home-title">
            Bienvenido a la aplicación
          </h1>
          
          {user ? (
            <>
              <p className="home-subtitle">
                Has iniciado sesión correctamente
              </p>
              
              <div className="home-user-info">
                <span className="home-user-email">{user.email}</span>
              </div>
              
              <div className="home-feature-box">
                <span className="home-feature-icon">🔒</span>
                <p className="home-feature-text">
                  Contenido protegido visible solo para usuarios autenticados
                </p>
              </div>
            </>
          ) : (
            <>
              <p className="home-subtitle">
                Inicia sesión para acceder al contenido exclusivo
              </p>
              
              <Link to="/login" className="home-cta">
                Iniciar sesión
              </Link>
            </>
          )}
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default HomePage;