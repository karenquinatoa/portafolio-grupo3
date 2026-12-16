import { Link } from "react-router";
import Main from "../main/Main";
import "./Header.css";

const Header = () => {
  return (
    <header id="inicio">
      <nav className="navbar__container">
        <p className="navbar__logo">Karen Quinatoa</p>
        <ul className="navbar__menu">
          <li><a href="#inicio">Inicio</a></li>
          <li><a href="#about">Sobre mí</a></li>
          <li><a href="#proyectos">Proyectos</a></li>
          <li><a href="#contacto">Contacto</a></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register">Registro</Link></li>
        </ul>
      </nav>
      <Main />
    </header>
  );
};

export default Header;
