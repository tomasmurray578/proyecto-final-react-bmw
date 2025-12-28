import { useState } from "react";
import "../styles/contact.css";

function Contact() {
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const handleChange = (e) => {
        const { name, value } = e.target;

        setForm((prev) => ({
            ...prev,
            [name]: value,
        }));

        console.log("Input change:", name, value);
    };

    const handleSubmit = (e) => {
        e.preventDefault(); // ✅ consigna

        console.log("Formulario enviado:", form);

        // Acá NO hacemos integración real (consigna). Solo simulamos.
        alert("Formulario enviado (simulación). Mirá la consola.");

        // Reset
        setForm({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    };

    const handleReset = () => {
        console.log("Formulario reseteado");
        setForm({
            name: "",
            email: "",
            phone: "",
            subject: "",
            message: "",
        });
    };

    return (
        <section id="contacto" className="section">
            <div className="container-narrow">
                <h2 className="section-title">Contacto</h2>
                <p className="section-subtitle">
                    Dejanos tus datos y te contactamos a la brevedad.
                </p>
                <form className="contact-form" onSubmit={handleSubmit}>
                    <div className="form-row">
                        <label htmlFor="name">Nombre</label>
                        <input
                        id="name"
                        name="name"
                        type="text"
                        value={form.name}
                        onChange={handleChange}
                        required
                        placeholder="Tu nombre"
                        />
                    </div>
                    <div className="form-row">
                        <label htmlFor="email">Email</label>
                        <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        required
                        placeholder="tuemail@email.com"
                        />
                    </div>
                    <div className="form-row">
                        <label htmlFor="phone">Teléfono</label>
                        <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="11 1234 5678"
                        />
                    </div>
                    <div className="form-row">
                        <label htmlFor="subject">Asunto</label>
                        <input
                        id="subject"
                        name="subject"
                        type="text"
                        value={form.subject}
                        onChange={handleChange}
                        placeholder="Consulta por un modelo"
                        />
                    </div>
                    <div className="form-row">
                        <label htmlFor="message">Mensaje</label>
                        <textarea
                        id="message"
                        name="message"
                        value={form.message}
                        onChange={handleChange}
                        required
                        placeholder="Escribí tu mensaje..."
                        rows={5}
                        />
                    </div>
                    <div className="form-actions">
                        <button type="submit" className="btn-submit">
                            Enviar
                        </button>
                        <button type="button" className="btn-reset" onClick={handleReset}>
                            Reset
                        </button>
                    </div>
                </form>
            </div>
        </section>
    );
}

export default Contact;