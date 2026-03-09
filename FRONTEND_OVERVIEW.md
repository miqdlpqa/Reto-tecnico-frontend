# Frontend - Visión General del Desarrollo

## 📋 Resumen Ejecutivo

Se ha desarrollado un **módulo completo de gestión de divisiones organizacionales** utilizando **React 19.2.0 + Vite 7.3.1 + Ant Design 6.3.1**. La aplicación proporciona una interfaz moderna e intuitiva para gestionar la estructura organizacional, con funcionalidades de CRUD, búsqueda avanzada, filtrado y una arquitectura escalable.

**Stack Tecnológico**:
- Frontend: React with Hooks
- UI Framework: Ant Design 6.3.1
- Build Tool: Vite 7.3.1
- Backend Integration: API REST en puerto 8000
- Estilos: CSS3 + Ant Design theming

---

## 🎯 Objetivos Alcanzados

### ✅ Funcionalidad Principal
1. **CRUD Completo**: Crear, leer, actualizar y eliminar divisiones
2. **Gestión de Estructura Organizacional**: Relaciones padre-hijo entre divisiones
3. **Interfaz Intuitiva**: Navegación clara con pestañas y menú principal
4. **Búsqueda Avanzada**: Filtrado por columna con opciones múltiples
5. **Integración Backend**: Sincronización en tiempo real con API REST

### ✅ Características de Usuario
- Tabla responsiva con 6 columnas de información
- Checkboxes para seleccionar múltiples filas
- Filtros mejorados con búsqueda integrada en cada columna
- Selector de columna para búsqueda contextual
- Botones de acción (Editar, Eliminar)
- Paginación de 10 elementos por página
- Mensajes de confirmación y retroalimentación

### ✅ Tecnología
- Hot Module Replacement (HMR) para recarga en vivo
- Normalización automática de datos backend
- Manejo robusto de errores y excepciones
- Arquitectura modular y escalable

---

## 🏗️ Arquitectura del Proyecto

### Componentes Principales

#### 1. **Layout.jsx** - Estructura General
```
├── Header (navbar azul degradado)
│   ├── Logo Blanco (izquierda)
│   ├── Menú: Dashboard, Organización, Modelos, Seguimiento
│   ├── Iconos: Búsqueda, Ayuda, Notificaciones
│   ├── Dropdown: Perfil del usuario
│   └── Logo (derecha)
├── Content (área principal)
│   ├── Título "Organización"
│   ├── Pestañas: Divisiones, Colaboradores, Listado, Árbol
│   └── Contenido dinámico (cambia según pestaña)
```

**Responsabilidades**:
- Estructura general de la aplicación
- Navegación principal
- Gestión de pestañas
- Integración de submódulos

#### 2. **DivisionsModule.jsx** - Gestor de Divisiones
La tabla principal con toda la funcionalidad de gestión:
- Visualización de datos en tabla paginada
- CRUD operations (Crear, Editar, Eliminar)
- Filtros avanzados con búsqueda
- Selección múltiple de filas
- Sorting en columnas

**Funciones Clave**:
- `loadDivisions()` - Carga datos del backend
- `getParentDivisionName()` - Resuelve IDs a nombres
- `createCustomFilterDropdown()` - Filtros con búsqueda
- `handleCreate/Edit/Delete()` - Operaciones CRUD

#### 3. **divisionService.js** - Capa de API
Abstracción de todas las llamadas al backend:
- `getAllDivisions()` - GET /divisions
- `getDivisionById()` - GET /divisions/:id
- `createDivision()` - POST /divisions
- `updateDivision()` - PUT /divisions/:id
- `deleteDivision()` - DELETE /divisions/:id

**Características**:
- Normalización de datos (mapeo de campos backend)
- Manejo flexible de diferentes formatos de respuesta
- Logging para debugging
- Manejo de errores robusto

#### 4. **api.js** - Configuración
Punto central para la URL de la API:
```javascript
const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000/api';
```

---

## 📊 Flujo de Datos

```
Backend (API)
     ↓
divisionService.js (normalizador)
     ↓
DivisionsModule.jsx (estado, lógica)
     ↓
Table Component (presentación)
```

### Ejemplo: Ciclo de Vida de Datos
1. Usuario abre la app → **loadDivisions()** en useEffect
2. Petición GET a `/api/divisions` → normalización en service
3. Datos almacenados en estado `divisions`
4. Tabla renderiza con datos normalizados
5. Usuario filtra/busca → lógica local en `filteredDivisions`
6. Usuario edita registro → PUT request → recarga tabla

---

## 🎨 Diseño y UI

### Paleta de Colores
- **Primario**: #2e52f8 → #56A7F2 (header degradado)
- **Secundario**: #1890ff (filtros, links activos)
- **Texto oscuro**: #333
- **Texto secundario**: #666
- **Fondo**: #f5f5f5
- **Blanco**: #FFFFFF

### Componentes de Ant Design Utilizados
- **Layout**: Header, Layout, Content
- **Table**: Tabla principal con sorting, filtrado, paginación
- **Form**: Modales de crear/editar
- **Modal**: Diálogos para operaciones
- **Button**: Acciones y controles
- **Select**: Dropdowns
- **Input**: Campos de búsqueda
- **Badge**: Contador de notificaciones
- **Empty**: Estados vacíos
- **Checkbox**: Selección de filas

---

## 🔄 Flujos Principales

### Crear una División
1. Usuario click "Nueva División"
2. Se abre Modal con Form
3. Usuario completa campos (nombre, padre, nivel, etc.)
4. Click OK → `handleCreate()` → POST a API
5. Éxito → Recarga tabla + mensaje
6. Error → Muestra error al usuario

### Editar una División
1. Usuario click icono "Editar"
2. Obtiene datos actuales con `getDivisionById()`
3. Modal renderiza con valores precargados
4. Usuario modifica campos
5. Click OK → `handleUpdate()` → PUT a API
6. Recarga tabla

### Eliminar una División
1. Usuario click icono "Eliminar"
2. Popconfirm pide confirmación
3. Si confirma → DELETE a API
4. Recarga tabla o muestra error

### Buscar y Filtrar
1. Usuario selecciona columna en dropdown
2. Usuario escribe en buscador
3. Filtro local: `filteredDivisions` evalúa criterios
4. Tabla renderiza solo resultados

### Filtro Avanzado por Columna
1. Usuario click en icono de filtro (⬡) en columna
2. Modal muestra opciones de ese campo
3. Usuario busca/selecciona múltiples valores
4. Click OK → aplica filtro
5. Tabla muestra solo filas que coinciden

---

## 📁 Estructura de Carpetas

```
frontend/
├── src/
│   ├── assets/
│   │   ├── images/
│   │   │   ├── logo-blanco.png (logo izquierda)
│   │   │   ├── logo.png (logo derecha)
│   │   │   ├── group.png (búsqueda)
│   │   │   └── mask-group.png (perfil)
│   │   └── react.svg
│   ├── components/
│   │   ├── Layout.jsx (estructura principal)
│   │   ├── Layout.css
│   │   ├── DivisionsModule.jsx (tabla gestión)
│   │   └── DivisionsModule.css
│   ├── services/
│   │   └── divisionService.js (API calls)
│   ├── config/
│   │   └── api.js (config URL)
│   ├── App.jsx (root component)
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env (variables de entorno)
├── .env.example
├── package.json
├── vite.config.js
└── index.html
```

---

## 🚀 Características Implementadas

### Tabla de Divisiones
| Característica | Estado | Notas |
|---|---|---|
| Visualizar divisiones | ✅ | Con paginación de 10 |
| Crear nueva división | ✅ | Modal con validación |
| Editar división | ✅ | Con datos precargados |
| Eliminar división | ✅ | Con confirmación |
| Sorting | ✅ | En todas las columnas |
| Búsqueda por columna | ✅ | Selector + texto |
| Filtros avanzados | ✅ | Con búsqueda integrada |
| Selección múltiple | ✅ | Checkboxes |
| Resolución padre-hijo | ✅ | Muestra nombre, no ID |

### Navegación
| Elemento | Estado | Notas |
|---|---|---|
| Header navbar | ✅ | Con menú y dropdown usuario |
| Pestañas | ✅ | Divisiones, Colaboradores, Listado, Árbol |
| Menú horizontal | ✅ | Dashboard, Organización, Modelos, Seguimiento |
| Responsive | ✅ | Adaptable a móvil |

### Integración Backend
| Aspecto | Estado | Notas |
|---|---|---|
| API calls | ✅ | Todas las operaciones CRUD |
| Manejo errores | ✅ | Try-catch + mensajes |
| Normalización datos | ✅ | Mapeo de campos backend |
| Caché/Estado | ✅ | Variables locales |

---

## 🔧 Configuración y Deployment

### Variables de Entorno (.env)
```env
VITE_API_URL=http://localhost:8000/api
```

### Scripts Disponibles
```bash
npm run dev      # Inicia servidor desarrollo Vite
npm run build    # Build para producción
npm run preview  # Preview del build
npm run lint     # ESLint check
```

### Puerto por Defecto
- **Frontend**: http://localhost:5174 (o próximo disponible)
- **Backend**: http://localhost:8000

---

## 📚 Documentación Adicional

- **ARCHITECTURE.md** - Arquitectura técnica detallada
- **DIVISION_MODULE_README.md** - Documentación del módulo de divisiones
- **STYLING_GUIDE.md** - Guía completa de personalización
- **QUICK_EDIT_GUIDE.md** - Guía rápida para editar colores y tipografía

---

## 🎓 Decisiones de Diseño

### 1. Por qué Ant Design
- Componentes profesionales pre-built
- UI consistente y polida
- Amplio soporte y comunidad
- Fácil theming y customización

### 2. Por qué Vite
- Desarrollo rápido con HMR
- Build optimizado
- Menor bundle size
- Config simple

### 3. Por qué Normalización de Datos
- Backend y frontend pueden tener diferentes esquemas
- Desacoplamiento entre capas
- Mantenimiento más fácil
- Escalabilidad futura

### 4. Por qué Componentes Funcionales
- Hooks más simples que clases
- Estado local y efectos claros
- Mejor rendimiento
- Código más legible

---

## 🐛 Consideraciones Técnicas

### Manejo de Errores
- Try-catch en todas las operaciones async
- Mensajes de error amigables al usuario
- Logging en consola para debugging

### Performance
- Paginación limita elementos renderizados
- Filtros locales (sin nueva petición)
- Memoización de funciones costosas

### Escalabilidad
- Estructura permite agregar nuevos módulos
- Service layer desacoplado
- CSS modular por componente

---

## 🔮 Próximas Fases (Opcional)

1. **Autenticación**: Login y control de acceso
2. **Exportar/Importar**: CSV, Excel
3. **Historial**: Auditoría de cambios
4. **Notificaciones**: Real-time updates
5. **Offline Mode**: Sincronización diferida
6. **Reportes**: Visualizaciones e insights

---

## 📞 Contacto y Soporte

Para preguntas o issues:
1. Consultar documentación en `ARCHITECTURE.md`
2. Revisar `STYLING_GUIDE.md` para cambios visuales
3. Leer `DIVISION_MODULE_README.md` para lógica específica

---

**Versión**: 1.0.0  
**Estado**: Producción  
**Última actualización**: 8 de Marzo, 2026  
**Desarrollador**: Frontend Team
