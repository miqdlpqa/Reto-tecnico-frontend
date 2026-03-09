# 🏗️ Arquitectura del Módulo de Divisiones

## 📐 Diagrama de Componentes

```
┌─────────────────────────────────────────────────────────────┐
│                    App (App.jsx)                            │
│          (ConfigProvider + Spanish Locale)                  │
└──────────────────────────┬──────────────────────────────────┘
                           │
                           ▼
      ┌────────────────────────────────────────┐
      │      Layout.jsx (Estructura)           │
      │   - Header (Navbar + Logos)            │
      │   - Menu (Dashboard, Organización...)  │
      │   - Tabs (Divisiones, Colaboradores...) │
      └────────────┬─────────────────────────┘
                   │
                   ├── if (tab === 'divisiones')
                   │
                   ▼
      ┌──────────────────────────────────────┐
      │   DivisionsModule (CRUD Principal)   │
      │  src/components/DivisionsModule.jsx  │
      │                                      │
      │  - Tabla con 6 columnas              │
      │  - Search + Filter avanzado          │
      │  - Checkboxes (selección múltiple)   │
      │  - Modales CRUD (Create/Edit/Delete) │
      └────┬───────────────────────────────┘
           │
           ▼
      ┌───────────────────────────────────┐
      │  divisionService.js (API Layer)   │
      │   - CRUD operations               │
      │   - Data normalization            │
      │   - Error handling                │
      │   - API configuration             │
      └────┬──────────────────────────────┘
           │
           ▼ (HTTP REST)
      ┌──────────────────────────────┐
      │  Backend API                 │
      │  (Node/Express, Django, etc) │
      │                              │
      │ http://localhost:8000/api    │
      │  (Configurable via .env)     │
      └──────────────────────────────┘
```

---

## 📦 Estructura de Carpetas

```
frontend/
│
├── public/
│   └── (Archivos estáticos)
│
├── src/
│   ├── assets/
│   │   ├── images/           (Logo + Icons)
│   │   │   ├── logo-blanco.png
│   │   │   ├── logo.png
│   │   │   ├── group.png
│   │   │   ├── mask-group.png
│   │   │   └── react.svg
│   │   └── (Otros recursos)
│   │
│   ├── components/
│   │   ├── Layout.jsx        (Navbar + Menú + Pestañas)
│   │   ├── Layout.css
│   │   ├── DivisionsModule.jsx (Tabla CRUD principal)
│   │   └── DivisionsModule.css  
│   │
│   ├── services/
│   │   └── divisionService.js        (API calls + normalization)
│   │
│   ├── config/
│   │   └── api.js            (Configuración URL API)
│   │
│   ├── App.jsx               (Componente raíz)
│   ├── App.css
│   ├── index.css
│   ├── main.jsx              (Entry point)
│   └── index.html
│
├── .env                      (VITE_API_URL=http://localhost:8000/api)
├── .env.example
├── .gitignore
├── eslint.config.js
├── vite.config.js
├── package.json
└── package-lock.json
```

---

## 🔄 Flujo de Datos

### 1. Carga Inicial

```
Navegador abre http://localhost:5174
    │
    ▼
React monta App.jsx
    │
    ▼
App renderiza Layout.jsx  
    │
    ▼
Layout renderiza DivisionsModule (en tab 'divisiones')
    │
    ▼
useEffect() en DivisionsModule
    │
    ▼
Llama loadDivisions()
    │
    ├─→ getAllDivisions() (divisionService.js)
    │   │
    │   └─→ fetch('http://localhost:8000/api/divisions')
    │       │
    │       └─→ Backend retorna JSON normalizado
    │
    ▼
Tabla se rellena con datos
    │
    ▼
Estado: divisions = [...normalizado...]
```

### 2. Búsqueda Avanzada

```
Usuario selecciona columna en dropdown
    │
    ▼
setSearchColumn(valor)
    │
    ▼
Usuario escribe en input search
    │
    ▼
setSearchText(texto)
    │
    ▼
filteredDivisions se recalcula automáticamente
    │
    ├─→ Si searchColumn = null: búsqueda deshabilitada
    │
    ├─→ Si searchColumn = 'name': busca en nombre
    │
    ├─→ Si searchColumn = 'parent_id': busca en división superior
    │
    ├─→ Si searchColumn = 'level': busca en nivel (número)
    │
    ▼
Tabla se actualiza (sin ir al servidor)
```

### 3. Crear División

```
Usuario clickea "Nueva División"
    │
    ▼
Modal abre (isModalVisible = true)
    │
    ▼
Usuario llena formulario
    │
    ▼
Usuario clickea "Crear"
    │
    ▼
Validar campos con Form.validateFields()
    │
    ▼
createDivision(values) → fetch POST
    │
    ├─→ Backend retorna nueva División
    │
    ▼
Modal cierra
    │
    ▼
loadDivisions() recarga tabla
    │
    ▼
message.success() muestra confirmación
```

### 4. Editar División

```
Usuario clickea ✏️
    │
    ▼
getDivisionById(id) carga datos actuales
    │
    ├─→ form.setFieldsValue(data) rellena modal
    │
    ▼
Modal abre en modo "Editar"
    │
    ▼
Usuario modifica campos
    │
    ▼
Usuario clickea "Actualizar"
    │
    ▼
updateDivision(id, values) → fetch PUT
    │
    ├─→ Backend retorna División actualizada
    │
    ▼
loadDivisions() recarga tabla
```

### 5. Eliminar División

```
Usuario clickea 🗑️
    │
    ▼
Popconfirm pide confirmación
    │
    ▼
Usuario confirma
    │
    ▼
deleteDivision(id) → fetch DELETE
    │
    ├─→ Backend retorna confirmación
    │
    ▼
loadDivisions() recarga tabla
```

---

## 🔌 Conexiones de API

### Cliente (Frontend)

```javascript
import API_BASE_URL from '../config/api.js';

fetch(`${API_BASE_URL}/divisions`)
// → http://localhost:8000/api/divisions
```

### Servidor (Backend) - Ejemplo Node/Express

```javascript
const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

// GET - Obtener todas las divisiones
app.get('/api/divisions', (req, res) => {
  // Retornar array de divisiones normalizadas
  res.json([
    {
      id: 1,
      name: 'Dirección General',
      parent_id: null,
      level: 1,
      collaborators: 15,
      ambassador: 'Juan Pérez',
      created_at: '2024-01-15T10:00:00',
      updated_at: '2024-01-15T10:00:00'
    },
    // ...más divisiones
  ]);
});

// GET - Obtener una división específica
app.get('/api/divisions/:id', (req, res) => {
  // Retornar división por ID
  res.json({ id: 1, name: 'Dirección General', ...});
});

// POST - Crear nueva división
app.post('/api/divisions', (req, res) => {
  // Validar datos, insertar en BD
  res.json({ id: 2, name: req.body.name, ...});
});

// PUT - Actualizar división
app.put('/api/divisions/:id', (req, res) => {
  // Actualizar en BD
  res.json({ id: req.params.id, ...req.body });
});

// DELETE - Eliminar división
app.delete('/api/divisions/:id', (req, res) => {
  // Eliminar de BD
  res.json({ success: true });
});

app.listen(8000, () => console.log('Server running on :8000'));
```

---

## 📊 Estructura de Estado (React)

```javascript
DivisionsModule.jsx {
  // Datos
  divisions: Array<Division>              // Todas las divisiones del backend
  filteredDivisions: Array<Division>      // Divisiones después de filtros
  
  // UI Modal
  isModalVisible: Boolean                 // Modal CRUD visible/hidden
  isEditing: Boolean                      // Modo edición vs creación
  editingDivisionId: Number               // ID de división siendo editada
  
  // Tabla
  selectedRowKeys: Array<Number>          // IDs de filas seleccionadas
  sortedInfo: Object                      // Info sorting (columna, dirección)
  pageSize: number                        // Items por página (default 10)
  
  // Búsqueda & Filtros
  searchColumn: String | null             // Columna seleccionada (name, parent_id, level, etc)
  searchText: String                      // Texto a buscar
  
  // Filtros Avanzados
  filters: {
    division: Array<String>               // Nombres de divisiones seleccionadas
    parentDivision: Array<Number>         // IDs de divisiones padre
    level: Array<Number>                  // Niveles seleccionados
  }
  
  // Controladores
  loading: Boolean                        // Cargando datos
  error: String | null                    // Mensaje de error
}
```

---

## 🎯 Responsabilidades de Componentes

### Layout.jsx (~450 líneas)
**Propósito**: Estructura general de la aplicación
- Header con navbar y logos
- Menú horizontal (Dashboard, Organización, Modelos, Seguimiento)
- Sistema de pestañas (Divisiones, Colaboradores, Listado, Árbol)
- Gestión de estado de pestaña activa
- Importación de imágenes desde assets/images/

### DivisionsModule.jsx (~550 líneas)
**Propósito**: Gestión completa de divisiones organizacionales
- Tabla interactiva con 6 columnas
- Búsqueda por columna con selector
- Filtros avanzados (División, División Superior, Nivel)
- CRUD con modales
- Selección múltiple con checkboxes
- Sorting y paginación

### divisionService.js (~130 líneas)
**Propósito**: Capa de abstracción API
- `getAllDivisions()` - GET /divisions
- `getDivisionById(id)` - GET /divisions/:id
- `createDivision(data)` - POST /divisions
- `updateDivision(id, data)` - PUT /divisions/:id
- `deleteDivision(id)` - DELETE /divisions/:id
- `normalizeDivision(data)` - Mapeo de campos backend

---

## 🔐 Validaciones

### Frontend (DivisionsModule.jsx)

```javascript
// Creación/Edición de División
✓ Nombre (name) es requerido - validación Ant Design Form
✓ Nombre no puede estar vacío - trim() check
✓ Campos padre, nivel, colaboradores son opcionales
✓ Búsqueda es case-insensitive
✓ Números se comparan como números
✓ Strings se comparan con localeCompare()
✓ Filtros múltiples se aplican con AND logic
```

### Backend (API)

```javascript
✓ POST /divisions
  - Validar nombre no sea null/vacío
  - Validar parent_id sea válido (si se proporciona)
  - Validar level sea número
  - Validar collaborators sea número
  - Retornar 400 si validación falla

✓ PUT /divisions/:id
  - Validar ID existe en BD
  - Validar payload
  - Retornar 404 si no existe

✓ DELETE /divisions/:id
  - Validar ID existe
  - Puede usar cascada para subdivisiones
  - Retornar 404 si no existe

✓ Todas las respuestas
  - Retornar JSON válido
  - Incluir headers Content-Type: application/json
  - Todos los campos esperados
```

---

## 🚀 Deployment

### Desarrollo Local
```
Frontend:  http://localhost:5174
Backend:   http://localhost:8000
.env: VITE_API_URL=http://localhost:8000/api
```

### Producción
```bash
# 1. Build optimizado
npm run build
# → Genera carpeta dist/ (compilado y minificado)

# 2. Cambiar URL API
# .env: VITE_API_URL=https://api.produccion.com/api

# 3. Deploy
# Opción 1: Vercel
#   - Conectar repo Git
#   - Vercel detecta Vite automáticamente
#   - Deploy automático en cada push

# Opción 2: Netlify
#   - Conectar repo Git
#   - Build command: npm run build
#   - Deploy folder: dist

# Opción 3: Servidor propio (Nginx)
#   - Copiar contenido de dist/ a /var/www/html
#   - Configurar nginx para servir /index.html en rutas
#   - SSL certificate (Let's Encrypt)

# Opción 4: Docker
docker build -t divisiones-app .
docker run -p 80:5174 divisiones-app
```

---

## 📈 Rendimiento y Optimizaciones

### Frontend
- **State Management**: React Hooks (mínimo overhead)
- **Búsqueda Local**: En memoria, sin API calls (instantáneo)
- **Filtros Avanzados**: Evaluación local de criterios
- **Paginación**: Limita elementos renderizados a 10 por página
- **Rendering**: Optimizado con `key={division.id}` en listas
- **Hot Module Reload**: Vite HMR para desarrollo eficiente
- **Bundle Size**: ~180KB (gzipped) para Ant Design + React

### Backend (Recomendaciones)
- **GET /divisions**: 
  - Indexar por `id`, `parent_id`, `name`
  - Cache (Redis) si hay muchas consultas
  - Paginación en backend si BD es muy grande
- **DELETE /divisions/:id**: 
  - Usar cascada para subdivisiones
  - Validar integridad referencial
- **Validaciones**: 
  - Hacer en BD (constraints)
  - No confiar solo en validación frontend
- **Response Time**: 
  - Objetivo <200ms para GET
  - Objetivo <300ms para POST/PUT/DELETE

---

## 🔧 Tecnologías Usadas

```
┌─────────────────────┐
│   React 19.2.0      │  Framework principal
├─────────────────────┤
│   Vite 7.3.1        │  Build tool + dev server
├─────────────────────┤
│   Ant Design 6.3.1  │  UI Components profesional
├─────────────────────┤
│   Fetch API         │  Request HTTP nativo
├─────────────────────┤
│   CSS Modules       │  Estilos locales
└─────────────────────┘
```

---

## ✨ Características Implementadas

| Característica | Componente | Estado |
|---|---|---|
| **CRUD Completo** | DivisionsModule.jsx | ✅ Producción |
| **Create (POST)** | Modal + Form | ✅ Funcional |
| **Read (GET)** | Tabla principal | ✅ Funcional |
| **Update (PUT)** | Modal Edit | ✅ Funcional |
| **Delete (DELETE)** | Popconfirm | ✅ Funcional |
| **Búsqueda por columna** | Search bar + dropdown | ✅ Funcional |
| **Filtros avanzados** | Filter dropdowns | ✅ Integrado |
| **Sorting** | Table columns | ✅ Multi-columna |
| **Paginación** | Table pagination | ✅ 10 items/page |
| **Selección múltiple** | Table checkbox | ✅ Row selection |
| **Normalización datos** | divisionService | ✅ Field mapping |
| **Validaciones** | Form rules | ✅ Requeridos |
| **Mensajes** | message.* | ✅ Success/Error |
| **Navbar profesional** | Layout.jsx | ✅ Gradient header |
| **Menú navegación** | Layout.jsx | ✅ 4 opciones |
| **Sistema pestañas** | Layout.jsx | ✅ 4 pestañas |
| **Logos/Imágenes** | assets/images/ | ✅ Structure ready |
| **Iconos personalizados** | FilterOutlined, etc | ✅ Styled |
| **Backend integration** | divisionService | ✅ Port 8000 |
| **Error handling** | try-catch | ✅ Robust |
| **Responsive design** | CSS flexible | ✅ Mobile-ready |

---

## 📚 Guías Asociadas

| Documento | Propósito |
|-----------|----------|
| [README.md](README.md) | Introducción y quick start |
| [FRONTEND_OVERVIEW.md](FRONTEND_OVERVIEW.md) | Visión completa del desarrollo |
| [STYLING_GUIDE.md](STYLING_GUIDE.md) | Personalización de estilos |
| [QUICK_EDIT_GUIDE.md](QUICK_EDIT_GUIDE.md) | Cambios rápidos y comunes |
| [DIVISION_MODULE_README.md](DIVISION_MODULE_README.md) | Documentación del módulo |

## 🎓 Próximas Fases

1. **Autenticación**: Sistema de login y control de acceso
2. **Exportar/Importar**: CSV, Excel, PDF
3. **Historial**: Auditoría de cambios
4. **Notificaciones**: Real-time updates con WebSocket
5. **Reportes**: Visualizaciones e insights
6. **Offline Mode**: Sincronización diferida
7. **Caché Advanced**: Service Worker

## 📋 Información de Versión

- **Versión Proyecto**: 1.0.0
- **React**: 19.2.0
- **Vite**: 7.3.1
- **Ant Design**: 6.3.1
- **Node.js**: v18+ recomendado
- **Estado**: Production Ready ✅

## 🔗 Enlaces Útiles

- [React Documentation](https://react.dev)
- [Vite Guide](https://vitejs.dev)
- [Ant Design Components](https://ant.design/components/overview/)
- [Fetch API](https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)

---

**Última actualización**: 8 de Marzo, 2026  
**Mantenedor**: Frontend Team  
**Status**: ✅ Activa y en producción
