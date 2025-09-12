# Aplicación de Notas Rápidas

Una aplicación sencilla para crear y gestionar notas rápidas, desarrollada con React y siguiendo principios de código limpio.

## Características

- ✅ Crear notas rápidas
- ✅ Eliminar notas existentes
- ✅ Contador de caracteres (máximo 500)
- ✅ Interfaz responsiva y moderna
- ✅ Validación de entrada
- ✅ Fecha y hora de creación automática

## Tecnologías Utilizadas

- **React** - Biblioteca de interfaz de usuario
- **Vite** - Herramienta de construcción rápida
- **CSS Vanilla** - Estilos personalizados sin frameworks
- **PropTypes** - Validación de tipos para props

## Principios de Código Limpio Aplicados

### Separación de Responsabilidades
- **Componentes**: Cada componente tiene una responsabilidad específica
- **Hooks personalizados**: Lógica de estado separada de la presentación
- **Utilidades**: Funciones auxiliares reutilizables

### Nomenclatura Descriptiva
- Variables y funciones en español con snake_case
- Nombres que expresan claramente su propósito
- PropTypes para documentar interfaces

### Estructura Modular
```
src/
├── components/          # Componentes reutilizables
│   ├── FormularioNota/  # Formulario para crear notas
│   ├── ListaNotas/      # Lista de notas existentes
│   └── NotaItem/        # Item individual de nota
├── hooks/               # Hooks personalizados
│   └── useGestionNotas/ # Lógica de gestión de notas
└── utils/               # Funciones auxiliares
    └── helpers/         # Utilidades generales
```

## Instalación y Uso

1. Instalar dependencias:
```bash
npm install
```

2. Ejecutar en modo desarrollo:
```bash
npm run dev
```

3. Abrir http://localhost:5173 en el navegador

## Funcionalidades

### Agregar Notas
- Escribir en el área de texto
- Máximo 500 caracteres
- Botón se habilita solo con contenido válido

### Gestionar Notas
- Ver todas las notas con fecha de creación
- Eliminar notas individualmente
- Mensaje cuando no hay notas

### Validaciones
- No se pueden crear notas vacías
- Límite de caracteres respetado
- Confirmación visual de acciones

## Buenas Prácticas Implementadas

- **Componentes funcionales** con hooks
- **Validación de props** con PropTypes
- **Gestión de estado** centralizada
- **Manejo de eventos** optimizado
- **Accesibilidad** con labels y ARIA
- **Responsive design** para móviles
- **Separación de estilos** por componente+ Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
