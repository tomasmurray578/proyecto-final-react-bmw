import Home from "../components/Home.jsx";

function HomePage() {
    return (
        <Home
        title="BMW Palermo"
        subtitle="Tu próximo BMW, con atención personalizada y financiación a medida."
        ctaText="Sobre nosotros"
        aboutTitle="Sobre nosotros"
        aboutText="Somos una concesionaria oficial BMW en Buenos Aires. Ofrecemos atención personalizada, vehículos certificados, servicio oficial y opciones de financiación adaptadas a cada cliente."
        features={[
            "Vehículos certificados y con garantía oficial.",
            "Financiación flexible y planes personalizados.",
            "Servicio postventa con técnicos especializados.",
        ]}
        />
    );
}

export default HomePage;