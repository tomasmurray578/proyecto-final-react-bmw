import Gallery from "../components/Gallery.jsx";

import interior1 from "../assets/img/interior1.jpg";
import interior2 from "../assets/img/interior2.jpg";
import interior3 from "../assets/img/interior3.jpg";
import interior4 from "../assets/img/interior4.jpg";
import interior5 from "../assets/img/interior5.jpg";
import interior6 from "../assets/img/interior6.jpg";
import interior7 from "../assets/img/interior7.jpg";
import interior8 from "../assets/img/interior8.jpg";

function GalleryPage() {
    const images = [
        { src: interior1, alt: "Interior BMW 1" },
        { src: interior2, alt: "Interior BMW 2" },
        { src: interior3, alt: "Interior BMW 3" },
        { src: interior4, alt: "Interior BMW 4" },
        { src: interior5, alt: "Interior BMW 5" },
        { src: interior6, alt: "Interior BMW 6" },
        { src: interior7, alt: "Interior BMW 7" },
        { src: interior8, alt: "Interior BMW 8" },
    ];
    return <Gallery title="Galería" subtitle="Un vistazo a nuestros modelos e interiores." images={images} />;
}

export default GalleryPage;