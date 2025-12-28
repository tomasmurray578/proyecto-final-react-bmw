import PropTypes from "prop-types";
import "../styles/gallery.css";

function Gallery({ images, title, subtitle }) {
    return (
        <section id="galeria" className="section">
            <div className="container-wide">
                <h2 className="section-title">{title}</h2>
                <p className="section-subtitle">{subtitle}</p>

                <div className="gallery-grid">
                    {images.map((img) => (
                        <figure className="gallery-item" key={img.src}>
                            <img className="gallery-img" src={img.src} alt={img.alt} />
                        </figure>
                    ))}
                </div>
            </div>
        </section>
    );
}

Gallery.propTypes = {
    title: PropTypes.string.isRequired,
    subtitle: PropTypes.string.isRequired,
    images: PropTypes.arrayOf(
        PropTypes.shape({
            src: PropTypes.string.isRequired,
            alt: PropTypes.string.isRequired,
        })
    ).isRequired,
};

export default Gallery;