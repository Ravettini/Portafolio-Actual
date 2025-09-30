# 🚀 Portfolio Interactivo - Ignacio Ravettini

Portfolio web interactivo con temática espacial desarrollado con React Three Fiber. Navega por el universo mientras exploras mis proyectos, habilidades y experiencia profesional.

## ✨ Características

- **Navegación 3D Interactiva**: Viaja por el espacio con una nave espacial que se mueve entre planetas
- **Scroll Storytelling**: Cada planeta representa una sección diferente del portfolio
- **Animaciones Fluidas**: Implementadas con Framer Motion para transiciones suaves
- **Visualizaciones de Datos**: Gráficos interactivos con Chart.js
- **Formulario de Contacto**: Integrado con EmailJS para envío de mensajes
- **Diseño Responsive**: Optimizado para desktop y dispositivos móviles
- **Tema Espacial**: Fondo de estrellas animadas y efectos de partículas

## 🛠️ Tecnologías Utilizadas

- **React 18** - Framework principal
- **Vite** - Herramienta de construcción
- **React Three Fiber** - Renderizado 3D
- **@react-three/drei** - Utilidades para Three.js
- **TailwindCSS** - Estilos y diseño
- **Framer Motion** - Animaciones
- **Chart.js** - Visualizaciones de datos
- **EmailJS** - Envío de formularios
- **React Icons** - Iconografía

## 🚀 Instalación y Configuración

### Prerrequisitos

- Node.js (versión 16 o superior)
- npm o yarn

### Pasos de instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/ignacio-ravettini/portfolio-3d.git
   cd portfolio-3d
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   ```
   
   Edita el archivo `.env` con tus credenciales de EmailJS:
   ```
   VITE_EMAILJS_SERVICE_ID=tu_service_id
   VITE_EMAILJS_TEMPLATE_ID=tu_template_id
   VITE_EMAILJS_PUBLIC_KEY=tu_public_key
   ```

4. **Ejecutar en modo desarrollo**
   ```bash
   npm run dev
   ```

5. **Abrir en el navegador**
   ```
   http://localhost:3000
   ```

## 📁 Estructura del Proyecto

```
src/
├── components/           # Componentes React
│   ├── Navbar.jsx       # Barra de navegación
│   ├── Planet.jsx       # Componente de planeta 3D
│   ├── Spaceship.jsx    # Nave espacial 3D
│   ├── SectionIntro.jsx # Sección de inicio
│   ├── SectionAbout.jsx # Sección sobre mí
│   ├── SectionProjects.jsx # Sección de proyectos
│   ├── SectionData.jsx  # Sección de datos
│   ├── SectionContact.jsx # Sección de contacto
│   └── Modal.jsx        # Modal para proyectos
├── scenes/              # Escenas 3D
│   └── UniverseScene.jsx # Escena principal del universo
├── data/                # Datos del proyecto
│   └── projects.json    # Información de proyectos
├── styles/              # Estilos globales
│   └── globals.css      # CSS principal
├── App.jsx              # Componente principal
└── main.jsx             # Punto de entrada
```

## 🎮 Navegación

### Controles

- **Scroll**: Navega entre secciones (planetas)
- **Click en planetas**: Navegación directa a secciones
- **Navbar**: Navegación rápida con scroll suave

### Secciones

1. **🚀 Inicio**: Presentación y bienvenida
2. **🌍 Sobre mí**: Información personal y habilidades
3. **🪐 Proyectos**: Portfolio de trabajos realizados
4. **💎 Datos**: Visualizaciones de habilidades y experiencia
5. **🛸 Contacto**: Formulario de contacto y redes sociales

## 📊 Visualizaciones de Datos

La sección "Datos" incluye:

- **Gráfico de barras**: Nivel de competencia en diferentes tecnologías
- **Gráfico circular**: Distribución del tiempo entre diferentes actividades
- **Línea de tiempo**: Evolución profesional a lo largo de los años
- **Estadísticas**: Métricas clave de experiencia y proyectos

## 📧 Configuración de EmailJS

Para que el formulario de contacto funcione:

1. Crea una cuenta en [EmailJS](https://www.emailjs.com/)
2. Configura un servicio de email (Gmail, Outlook, etc.)
3. Crea una plantilla de email
4. Obtén las credenciales y añádelas al archivo `.env`

## 🎨 Personalización

### Colores y Temas

Los colores se pueden personalizar en `tailwind.config.js`:

```javascript
colors: {
  space: {
    // Colores del espacio
  },
  nebula: {
    // Colores de nebulosa
  }
}
```

### Contenido

- **Proyectos**: Edita `src/data/projects.json`
- **Información personal**: Modifica los componentes de sección
- **Redes sociales**: Actualiza los enlaces en `SectionContact.jsx`

## 🚀 Despliegue

### Vercel (Recomendado)

1. Conecta tu repositorio a Vercel
2. Configura las variables de entorno en el dashboard
3. Despliega automáticamente

### Netlify

1. Conecta tu repositorio a Netlify
2. Configura las variables de entorno
3. Despliega

### Build manual

```bash
npm run build
npm run preview
```

## 🔧 Scripts Disponibles

- `npm run dev` - Servidor de desarrollo
- `npm run build` - Build de producción
- `npm run preview` - Preview del build
- `npm run lint` - Linter de código

## 📱 Responsive Design

El portfolio está optimizado para:

- **Desktop**: Experiencia completa con efectos 3D
- **Tablet**: Adaptación de layout y controles
- **Mobile**: Navegación simplificada y optimizada

## 🎯 Rendimiento

- **Lazy loading** de componentes 3D
- **Optimización** de texturas y modelos
- **Compresión** de assets
- **Code splitting** automático con Vite

## 🤝 Contribuciones

Las contribuciones son bienvenidas. Para contribuir:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## 👨‍🚀 Autor

**Ignacio Ravettini**
- LinkedIn: [ignacio-ravettini-novellino](https://www.linkedin.com/in/ignacio-ravettini-novellino/)
- GitHub: [@ignacio-ravettini](https://github.com/ignacio-ravettini)

## 🙏 Agradecimientos

- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) por la integración de Three.js
- [TailwindCSS](https://tailwindcss.com/) por el sistema de diseño
- [Framer Motion](https://www.framer.com/motion/) por las animaciones
- [Chart.js](https://www.chartjs.org/) por las visualizaciones

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!


