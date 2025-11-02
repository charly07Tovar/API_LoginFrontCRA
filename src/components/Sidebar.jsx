import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AutenticacionContext";
import "../assets/styles/Sidebar.css";

const Sidebar = () => {
  const { user, logout } = useAuth();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();

  if (!user) return null;

  const toggleSidebar = () => {
    setIsCollapsed(!isCollapsed);
  };

  const isActive = (path) => location.pathname === path;

  const menuItems = [
    { path: "/", icon: "🏠", label: "Inicio" },
    { path: "/perfil", icon: "👤", label: "Perfil" },
    { path: "/configuracion", icon: "⚙️", label: "Configuración" },
  ];

  return (
    <aside className={`sidebar ${isCollapsed ? 'collapsed' : 'expanded'}`}>
      <div className="sidebar-header">
        <div className="sidebar-logo">
          <span className="sidebar-logo-icon">📱</span>
          <span className="sidebar-logo-text">Mi App</span>
        </div>
        <button 
          className="sidebar-toggle" 
          onClick={toggleSidebar}
          aria-label={isCollapsed ? "Expandir menú" : "Contraer menú"}
        >
          {isCollapsed ? "→" : "←"}
        </button>
      </div>

      <nav className="sidebar-nav">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`sidebar-link ${isActive(item.path) ? 'active' : ''}`}
            data-tooltip={item.label}
          >
            <span className="sidebar-link-icon">{item.icon}</span>
            <span className="sidebar-link-text">{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="sidebar-footer">
        <button
          onClick={logout}
          className="sidebar-logout"
          data-tooltip="Cerrar sesión"
        >
          <span className="sidebar-logout-text">Cerrar sesión</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;