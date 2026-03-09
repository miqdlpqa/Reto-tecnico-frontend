# 🏢 Módulo de Gestión de Divisiones - Frontend

Aplicación web moderna para gestionar la estructura organizacional mediante una interfaz intuitiva y responsiva. Construida con **React 19.2.0 + Vite 7.3.1 + Ant Design 6.3.1**.

## ⭐ Características Principales

- 📊 **Tabla interactiva** con paginación, sorting y filtrado
- 🔍 **Búsqueda avanzada** por columna con autocompletado
- ➕ **CRUD completo** (Crear, Leer, Actualizar, Eliminar divisiones)
- 🎯 **Filtros múltiples** con búsqueda integrada
- ✅ **Selección de filas** con checkboxes
- 🎨 **Diseño moderno** con Ant Design
- 🔌 **Integración Backend** con API REST
- ⚡ **Hot Module Reload** para desarrollo ágil

## 🚀 Quick Start

### Prerrequisitos
- Node.js (v16+)
- npm o yarn
- Backend corriendo en `http://localhost:8000`

### Instalación

```bash
# Instalar dependencias
npm install

# Iniciar servidor de desarrollo
npm run dev

# Build para producción
npm run build
```

La aplicación estará disponible en `http://localhost:5174`

## 📁 Estructura del Proyecto

```
src/
├── components/          # Componentes React
│   ├── Layout.jsx      # Navbar, menú, pestañas
│   └── DivisionsModule.jsx  # Tabla de divisiones
├── services/           # API & lógica
│   └── divisionService.js
├── config/            # Configuración
│   └── api.js
├── assets/            # Imágenes y recursos
│   └── images/
├── App.jsx            # Componente raíz
└── main.jsx           # Entry point
```

## 🔧 Configuración

### Variables de Entorno (.env)

```env
VITE_API_URL=http://localhost:8000/api
```

## 📚 Documentación

- **[FRONTEND_OVERVIEW.md](FRONTEND_OVERVIEW.md)** - Visión general del desarrollo frontend
- **[ARCHITECTURE.md](ARCHITECTURE.md)** - Arquitectura técnica detallada
- **[DIVISION_MODULE_README.md](DIVISION_MODULE_README.md)** - Documentación del módulo
- **[STYLING_GUIDE.md](STYLING_GUIDE.md)** - Guía de estilos y personalizacción
- **[QUICK_EDIT_GUIDE.md](QUICK_EDIT_GUIDE.md)** - Guía rápida para cambios comunes

## 🛠️ Stack Tecnológico

| Librería | Versión | Propósito |
|----------|---------|----------|
| React | 19.2.0 | UI Framework |
| Vite | 7.3.1 | Build tool & dev server |
| Ant Design | 6.3.1 | Componentes UI |

## 🎯 Funcionalidades

### Tabla de Divisiones
- ✅ Ver todas las divisiones con paginación
- ✅ Crear nueva división
- ✅ Editar división existente
- ✅ Eliminar con confirmación
- ✅ Búsqueda por columna
- ✅ Filtros avanzados
- ✅ Sorting en todas las columnas
- ✅ Selección múltiple

### Navegación
- Dashboard
- Organización (con pestañas)
  - Divisiones (funcional)
  - Colaboradores (placeholder)
  - Listado (placeholder)
  - Árbol (placeholder)
- Modelos
- Seguimiento

## 📡 Integración Backend

### API Endpoints Utilizados

```
GET    /divisions              # Obtener todas divisiones
GET    /divisions/:id          # Obtener división específica
POST   /divisions              # Crear división
PUT    /divisions/:id          # Actualizar división
DELETE /divisions/:id          # Eliminar división
```

### Campos de Datos

```javascript
{
  id: number,
  name: string,
  parent_id: number | null,
  level: number,
  collaborators: number,
  ambassador: string,
  created_at: date,
  updated_at: date
}
```

## 🎨 Personalizacción

### Colores Principales
- **Header Gradient**: #2e52f8 → #56A7F2
- **Primary**: #1890ff
- **Text Dark**: #333
- **Background**: #f5f5f5

Para cambios profundos, ver [STYLING_GUIDE.md](STYLING_GUIDE.md)

## ⚙️ Desarrollo

### Scripts Disponibles

```bash
npm run dev       # Inicia Vite con HMR
npm run build     # Build optimizado para producción
npm run preview   # Vista previa del build
npm run lint      # ESLint check
```

### Hot Module Reload (HMR)
Vite detecta automáticamente cambios y recarga el navegador sin perder estado.

## 🐛 Solución de Problemas

### El frontend no se conecta al backend
- Verificar que `VITE_API_URL` en `.env` es correcto
- Confirmar que backend está corriendo en puerto 8000
- Revisar Network tab en DevTools

### Los datos no cargan
- Abrir DevTools (F12) → Console
- Ver si hay errores de CORS
- Confirmar estructura de datos del backend

### Cambios no se reflejan
- Ctrl+Shift+R (hard refresh)
- Verificar que el servidor dev está corriendo (`npm run dev`)

## 📝 Notas

- La tabla actualiza automáticamente después de CRUD operations
- Los filtros se aplican localmente sin nueva petición
- El selector de columna permite buscar en una columna específica

## 🎓 Aprender Más

### Ant Design
- [Documentación oficial](https://ant.design/)
- [Componentes usados](https://ant.design/components/overview/)

### Vite
- [Documentación oficial](https://vitejs.dev/)
- [Configuración](https://vitejs.dev/config/)

### React Hooks
- [useState](https://react.dev/reference/react/useState)
- [useEffect](https://react.dev/reference/react/useEffect)

## 📦 Versión

**v1.0.0** - Funcional y listo para producción

## 📅 Actualización

Última revisión: 8 de Marzo, 2026
