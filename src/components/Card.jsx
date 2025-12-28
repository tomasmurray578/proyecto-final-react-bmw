import PropTypes from "prop-types";
import { Link } from "react-router-dom";

function Card({ image, title, description, price, buttonText, to }) {
    return (
        <article className="card h-100 shadow-sm">
            <img className="card-img-top" src={image} alt={title} />

            <div className="card-body d-flex flex-column">
                <h3 className="card-title h5">{title}</h3>
                <p className="card-text">{description}</p>

                {price && <p className="card-text fw-bold mt-auto">{price}</p>}

                <Link className="btn btn-dark mt-2" to={to}>
                    {buttonText}
                </Link>
            </div>
        </article>
    );
}

Card.propTypes = {
    image: PropTypes.string.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string.isRequired,
    price: PropTypes.string,
    buttonText: PropTypes.string,
    to: PropTypes.string.isRequired,
};

Card.defaultProps = {
    price: "",
    buttonText: "Ver más",
};

export default Card;