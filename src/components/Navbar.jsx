import PropTypes from "prop-types";
import { NavLink, Link, useLocation } from "react-router-dom"; 
import logoBmw from "../assets/img/logo-bmw.png";

function Navbar({ links }) {
    const location = useLocation();
    const isHome = location.pathname === "/";

    return (
        <header className="site-header">
            <nav className="navbar navbar-expand-lg navbar-bmw shadow-sm">
                <div className="container">
                    {isHome ? (
                        <div className="navbar-brand" aria-label="Inicio">
                            <img src={logoBmw} alt="Logo BMW" height="40" />
                        </div>
                    ) : (
                        <Link className="navbar-brand" to="/" aria-label="Ir al inicio">
                            <img src={logoBmw} alt="Logo BMW" height="40" />
                        </Link>
                    )}
                    <button
                    className="navbar-toggler"
                    type="button"
                    data-bs-toggle="collapse"
                    data-bs-target="#navMain"
                    aria-controls="navMain"
                    aria-expanded="false"
                    aria-label="Toggle navigation"
                    >
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navMain">
                        <ul className="navbar-nav ms-auto mb-2 mb-lg-0">
                            {links.map((item) => (
                                <li className="nav-item" key={item.to}>
                                    <NavLink
                                    to={item.to}
                                    className={({ isActive }) =>
                                        isActive ? "nav-link nav-link-active" : "nav-link"
                                    }
                                    >
                                        {item.label}
                                    </NavLink>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </nav>
        </header>
    );
}

Navbar.propTypes = {
    links: PropTypes.arrayOf(
        PropTypes.shape({
            label: PropTypes.string.isRequired,
            to: PropTypes.string.isRequired,
        })
    ).isRequired,
};

export default Navbar;