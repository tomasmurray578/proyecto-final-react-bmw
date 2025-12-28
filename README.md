# Proyecto Final Front End – Migración a React

Proyecto “BMW Palermo”: migración de un sitio previamente desarrollado en HTML y CSS hacia React, utilizando Vite y buenas prácticas de componentización.

## Tecnologías utilizadas
- React
- Vite
- React Router DOM
- Bootstrap
- CSS por componente

## Estructura del proyecto
- src/components: componentes reutilizables (Navbar, Home, Cards, Gallery, Contact, Footer)
- src/styles: estilos CSS por componente
- src/assets: imágenes y recursos
- src/hooks: custom hooks

## Funcionalidades
- Navegación entre secciones mediante React Router
- Componentes reutilizables con props y PropTypes
- Cards de modelos con página de detalle
- Galería generada a partir de un array de imágenes
- Formulario de contacto controlado con useState
- Envío y reseteo del formulario en frontend
- Scroll automático al cambiar de página

## Instalación y ejecución
```bash
npm install
npm run dev