import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.jsx";
import Footer from "./Footer.jsx";
import ScrollToTop from "./ScrollToTop.jsx";

function Layout() {
    const navLinks = [
        { label: "Inicio", to: "/" },
        { label: "Modelos", to: "/modelos" },
        { label: "Galería", to: "/galeria" },
        { label: "Contacto", to: "/contacto" },
    ];

    return (
        <>
        <Navbar links={navLinks} />
        <ScrollToTop />
        <main>
            <Outlet />
        </main>
        <Footer />
        </>
    );
}

export default Layout;