import { useParams, Link } from "react-router-dom";
import { getModelById } from "../data/models.js";
import "../styles/model.css";

function ModelDetailPage() {
    const { id } = useParams();
    const model = getModelById(id);

    if (!model) {
        return (
            <section className="section">
                <div className="container-narrow">
                    <h2>Modelo no encontrado</h2>
                    <Link to="/modelos">Volver a modelos</Link>
                </div>
            </section>
        );
    }

    return (
        <section className="section">
            <div className="container-narrow">
                <h1 className="section-title">{model.name}</h1>
                <p className="section-subtitle">{model.tagline}</p>

                <img
                src={model.image}
                alt={model.name}
                style={{ width: "100%", borderRadius: 14, margin: "18px 0" }}
                />

                <p>{model.description}</p>

                <ul>
                    {model.features.map((f) => (
                        <li key={f}>{f}</li>
                    ))}
                </ul>

                <div style={{ marginTop: 16, display: "flex", gap: 12 }}>
                    <Link className="btn btn-dark" to="/contacto">
                    Consultar
                    </Link>
                    <Link className="btn btn-outline-dark" to="/modelos">
                    Volver
                    </Link>
                </div>
            </div>
        </section>
    );
}

export default ModelDetailPage;