import PropTypes from "prop-types";
import "../styles/home.css";

function Home({ title, subtitle, ctaText, aboutTitle, aboutText, features }) {
    return (
        <>
        {/* HERO */}
        <section className="hero" id="home">
            <div className="hero-overlay">
                <h1 className="hero-title">{title}</h1>
                <p className="hero-subtitle">{subtitle}</p>
                <a className="btn-cta" href="#about">
                    {ctaText}
                </a>
            </div>
        </section>

        {/* ABOUT */}
        <section className="about section" id="about">
            <div className="container-narrow">
                <h2>{aboutTitle}</h2>
                <p>{aboutText}</p>
                <ul className="features">
                    {features.map((f) => (
                        <li key={f}>{f}</li>
                    ))}
                </ul>
            </div>
        </section>
        </>
    );
}

Home.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    ctaText: PropTypes.string.isRequired,
    aboutTitle: PropTypes.string.isRequired,
    aboutText: PropTypes.string.isRequired,
    features: PropTypes.arrayOf(PropTypes.string).isRequired,
};

export default Home;