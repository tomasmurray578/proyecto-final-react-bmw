import "../styles/common.css";
import { Link, useLocation } from "react-router-dom";

function Footer() {
    const location = useLocation();
    return (
        <footer className="site-footer">
            <div className="container-narrow footer-content">
                <p className="footer-copy">
                    © {new Date().getFullYear()} BMW Palermo. Todos los derechos reservados.
                </p>

                <div className="footer-social">
                    {location.pathname === "/" ? (
                        <span title="Inicio">
                            <i className="bi bi-house-door" />
                        </span>
                    ) : (
                        <Link to="/" aria-label="Ir al inicio" title="Inicio">
                            <i className="bi bi-house-door" />
                        </Link>
                    )}
                    {location.pathname === "/contacto" ? (
                        <span title="Contacto">
                            <i className="bi bi-envelope" />
                        </span>
                    ) : (
                        <Link to="/contacto" aria-label="Ir a contacto" title="Contacto">
                            <i className="bi bi-envelope" />
                        </Link>
                    )}
                    {location.pathname === "/galeria" ? (
                        <span title="Galería">
                            <i className="bi bi-images" />
                        </span>
                    ) : (
                        <Link to="/galeria" aria-label="Ir a galería" title="Galería">
                            <i className="bi bi-images" />
                        </Link>
                    )}
                </div>
            </div>
        </footer>
    );
}

export default Footer;