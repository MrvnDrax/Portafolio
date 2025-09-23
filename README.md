# 🚀 DevMeza Portfolio

> Una aplicación web moderna y responsive para mostrar habilidades, proyectos y experiencia profesional.

¡¡¡ Aun se encuentra en desarrollo !!!

## ✨ Características

- 🎨 **Diseño Moderno**: Interfaz elegante y responsive construida con Mantine UI
- 🌐 **Multiidioma**: Soporte completo para español e inglés
- ⚡ **Rendimiento Optimizado**: Construido con Vite para carga ultra-rápida
- 🎯 **Componentes Reutilizables**: Arquitectura modular y mantenible
- 📄 **CV Descargable**: Currículum disponible en formato PDF

## 🛠️ Tecnologías Utilizadas

### Frontend Core
- **React 19** - Biblioteca de interfaz de usuario
- **Vite** - Build tool y dev server ultra-rápido
- **JavaScript ES6+** - Lenguaje de programación moderno

### UI/UX
- **Mantine UI** - Sistema de componentes moderno
- **Tabler Icons** - Biblioteca de iconos
- **CSS Modules** - Estilos modulares y mantenibles
- **PostCSS** - Procesamiento avanzado de CSS


## 📁 Estructura del Proyecto

```
portafolio/
├── public/
│   ├── curriculum/          # Documentos PDF
│   ├── icons/              # Iconos de tecnologías
│   │   ├── bcIcons/        # Backend icons
│   │   └── frIcons/        # Frontend icons
│   └── images/             # Imágenes del proyecto
├── src/
│   ├── components/         # Componentes React
│   │   ├── common/         # Componentes compartidos
│   │   ├── contact/        # Sección de contacto
│   │   ├── footer/         # Pie de página
│   │   ├── main/           # Componentes principales
│   │   └── navbar/         # Barra de navegación
│   ├── context/            # Context API para estado global
│   ├── data/               # Datos estáticos (skills, etc.)
│   ├── hooks/              # Custom hooks
│   └── assets/             # Recursos estáticos
└── config files           # Configuración de herramientas
```

## 🚀 Inicio Rápido

### Prerrequisitos

- **Node.js** (versión 18 o superior)
- **npm** o **yarn**

### Instalación

1. **Clonar el repositorio**
   ```bash
   git clone <repository-url>
   cd portafolio
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

4. **Abrir en el navegador**
   
   La aplicación estará disponible en `http://localhost:5173`

## 🌐 Funcionalidades Principales

### Sistema de Traducción
- Cambio dinámico entre español e inglés
- Context API para gestión de estado de idioma
- Hook personalizado `useTranslation`

### Secciones del Portfolio
- **Home** - Presentación personal
- **Skills** - Habilidades técnicas (Frontend/Backend)
- **Portfolio** - Proyectos destacados
- **Contact** - Información de contacto


### Cambiar Idiomas
Modifica las traducciones en `src/hooks/useTranslation.js`

### Actualizar Estilos
Los estilos están organizados en archivos `.css` modulares junto a cada componente.

## 🚀 Despliegue

### Build de Producción
```bash
npm run build
```

## 📄 Licencia

Este proyecto es de código abierto y está disponible bajo la [Licencia MIT](LICENSE).

## 📞 Contacto

**Emiliano Meza** - DevMeza
- 💼 Portfolio: [emeza.tech]
- 📧 Email: [emiliano.meza.ochoa@iclud.com]
- 💼 LinkedIn: [www.linkedin.com/in/emiliano-meza-ochoa-08968a305]
- 🐱 GitHub: [https://github.com/MrvnDrax]

---

⭐ Si te gusta este proyecto, ¡dale una estrella en GitHub!
