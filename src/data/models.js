import x1Img from "../assets/img/x1.jpg";
import serie3Img from "../assets/img/serie3.jpg";
import x5Img from "../assets/img/x5.jpg";

export const MODELS = [
    {
        id: "x1",
        name: "BMW X1",
        tagline: "Compacto, versátil y tecnológico para la ciudad y la aventura.",
        description:
        "El BMW X1 es el SUV compacto ideal para quienes buscan versatilidad y un diseño robusto, preparado tanto para la ciudad como para la aventura.",
        image: x1Img,
        features: [
            "Motor eficiente TwinPower Turbo de 204 CV",
            "Gran espacio interior y capacidad de carga",
            "Pantalla curva BMW con sistema operativo 8",
            "Conectividad avanzada con Apple CarPlay y Android Auto",
        ],
    },
    {
        id: "serie3",
        name: "BMW Serie 3",
        tagline: "Elegancia, rendimiento y confort en cada viaje. Tecnología y diseño deportivo.",
        description:
        "El BMW Serie 3 es el sedán deportivo por excelencia. Combina el diseño elegante con un rendimiento superior y tecnología avanzada para una experiencia de conducción única.",
        image: serie3Img,
        features: [
            "Motor TwinPower Turbo de 258 CV",
            "Transmisión automática Steptronic de 8 velocidades",
            "Pantalla curva BMW con sistema multimedia avanzado",
            "Asistentes de conducción (Driving Assistant)",
        ],
    },
    {
        id: "x5",
        name: "BMW X5",
        tagline: "Lujo, potencia y espacio con tecnología de vanguardia.",
        description:
        "El BMW X5 redefine la elegancia y la potencia en un SUV premium, ideal para viajes largos o trayectos urbanos con el máximo confort.",
        image: x5Img,
        features: [
            "Motor 3.0 TwinPower Turbo de 340 CV",
            "Tracción integral xDrive inteligente",
            "BMW Live Cockpit Professional",
            "Sistema de sonido Harman Kardon premium",
        ],
    },
];

export const getModelById = (id) => MODELS.find((m) => m.id === id);