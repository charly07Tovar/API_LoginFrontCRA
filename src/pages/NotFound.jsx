import React from "react";
import { Link } from "react-router-dom";

const NotFoundPage = () => (
  <div style={{ textAlign: "center", marginTop: 80 }}>
    <h2>404 - Página no encontrada</h2>
    <p>Lo sentimos, la página que buscas no existe.</p>
    <Link to="/">Volver al inicio</Link>
  </div>
);

export default NotFoundPage;
