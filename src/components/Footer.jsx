import { useAuth } from "../context/AutenticacionContext";
import '../assets/styles/Footer.css';

const Footer = () => {
  const { user } = useAuth();

  return (
    <footer className={`footer ${user ? "footer--authenticated" : ""}`}>
      <div className="footer__container">
        <div className="footer__left">
          <span className="footer__brand">Mi Aplicación</span>
          <span className="footer__version">v1.0</span>
        </div>
        
        <div className="footer__center">
          <p className="footer__copyright">
            © {new Date().getFullYear()} Todos los derechos reservados
          </p>
        </div>
        
        <div className="footer__right">
          <a href="#" className="footer__link">Privacidad</a>
          <span className="footer__dot">•</span>
          <a href="#" className="footer__link">Términos</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
