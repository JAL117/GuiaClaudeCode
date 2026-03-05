# GuiaClaudeCode

[![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?logo=vite&logoColor=white)](https://vite.dev/)

Guia visual e interactiva que explica los 3 modos de operacion de Claude Code: **Sesion Unica**, **Sub-Agentes** y **Equipos de Agentes**. Incluye diagramas SVG animados para facilitar la comprension de cada modo.

## Vista previa

<!-- Agregar captura de pantalla aqui -->
![Vista previa de la aplicacion](screenshot-placeholder.png)

## Inicio rapido

```bash
# Clonar el repositorio
git clone https://github.com/tu-usuario/GuiaClaudeCode.git
cd GuiaClaudeCode

# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev
```

La aplicacion estara disponible en `http://localhost:5173`.

## Scripts disponibles

| Comando | Descripcion |
|---------|-------------|
| `npm run dev` | Inicia el servidor de desarrollo |
| `npm run build` | Genera la build de produccion |
| `npm run preview` | Previsualiza la build de produccion |
| `npm run lint` | Ejecuta ESLint |
| `npm run format` | Ejecuta Prettier |

## Estructura del proyecto

```
src/
  components/
    diagrams/              # Componentes de diagramas SVG
    ui/                    # Componentes reutilizables (Section, Tag, TokenBar)
    ClaudeCodeModes.tsx    # Componente principal de la pagina
  data/                    # Datos estaticos (configuracion de modos)
  styles/                  # CSS Modules y estilos globales
  App.tsx                  # Componente raiz
  main.tsx                 # Punto de entrada
```

## Tecnologias

- **React 19** - Biblioteca de UI
- **TypeScript** - Tipado estatico
- **Vite** - Herramienta de build
- **CSS Modules** - Estilos con scope local

## Licencia

[MIT](LICENSE)
