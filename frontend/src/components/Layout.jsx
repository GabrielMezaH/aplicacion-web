import { NavLink } from "react-router-dom";
import "./Layout.css";
import "../App.css";

function Layout({ children }) {
  return (
    <div className="layout">
      <header className="header">
        <div className="header-inner">
          <NavLink to="/" className="logo">
            Biblioteca Digital
          </NavLink>
          <nav className="nav">
            <NavLink to="/" end className={({ isActive }) => (isActive ? "activo" : "")}>
              Inicio
            </NavLink>
            <NavLink
              to="/catalogo"
              className={({ isActive }) => (isActive ? "activo" : "")}
            >
              Catálogo
            </NavLink>
            <NavLink
              to="/nuevo"
              className={({ isActive }) => (isActive ? "activo" : "")}
            >
              Nuevo libro
            </NavLink>
            <NavLink
              to="/acerca"
              className={({ isActive }) => (isActive ? "activo" : "")}
            >
              Acerca de
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="main">{children}</main>
      <footer className="footer">
        Biblioteca Digital
      </footer>
    </div>
  );
}

export default Layout;
