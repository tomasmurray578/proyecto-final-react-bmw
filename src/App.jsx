import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";

import HomePage from "./pages/HomePage.jsx";
import ModelsPage from "./pages/ModelsPage.jsx";
import ModelDetailPage from "./pages/ModelDetailPage.jsx";
import GalleryPage from "./pages/GalleryPage.jsx";
import ContactPage from "./pages/ContactPage.jsx";

function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
      <Route path="/" element={<HomePage />} />
        <Route path="/modelos" element={<ModelsPage />} />
        <Route path="/modelos/:id" element={<ModelDetailPage />} />
        <Route path="/galeria" element={<GalleryPage />} />
        <Route path="/contacto" element={<ContactPage />} />
        <Route path="*" element={<HomePage />} />
      </Route>
    </Routes>
  );
}

export default App;