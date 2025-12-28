import "../styles/cards.css";
import Card from "./Card.jsx";
import { MODELS } from "../data/models.js";

function CardsSection() {
    return (
        <section className="section">
            <div className="container-wide">
                <h2 className="section-title">Modelos</h2>
                <p className="section-subtitle">Conocé algunos de nuestros modelos destacados.</p>

                <div className="row g-4">
                    {MODELS.map((m) => (
                        <div className="col-12 col-md-6 col-lg-4" key={m.id}>
                            <Card
                            image={m.image}
                            title={m.name}
                            description={m.tagline}
                            buttonText="Ver más"
                            to={`/modelos/${m.id}`}
                            />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default CardsSection;