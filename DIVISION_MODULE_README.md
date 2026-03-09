# Módulo de Gestión de Divisiones

## 📋 Características Implementadas

✅ **CRUD Completo**
- ✓ Crear nuevas divisiones
- ✓ Consultar divisiones
- ✓ Actualizar divisiones existentes
- ✓ Eliminar divisiones

✅ **Listados**
- ✓ Listar todas las divisiones
- ✓ Listar subdivisiones de una división (en drawer lateral)

✅ **Búsqueda y Filtrado**
- ✓ Búsqueda de texto selectiva por columna
- ✓ Selector de columnas (Nombre, División Superior, Embajadores)
- ✓ Búsqueda en tiempo real

✅ **Ordenamiento**
- ✓ Ordenamiento ascendente/descendente en:
  - División (Nombre)
  - División Superior
  - Colaboradores
  - Nivel
  - Subdivisiones

✅ **Interfaz Intuitiva**
- ✓ Uso de Ant Design para UI profesional
- ✓ Modales para CRUD
- ✓ Drawer para ver subdivisiones
- ✓ Confirmaciones de eliminación
- ✓ Mensajes de éxito/error
- ✓ Interfaz en español

## 🚀 Cómo Usar

### 1. Instalación de Dependencias

Las dependencias ya están instaladas, pero si necesitas reinstalar:

```bash
npm install
```

### 2. Configurar URL del API

Edita el archivo `src/config/api.js`:

```javascript
const API_BASE_URL = 'http://localhost:3000/api'; // Cambia según tu backend
```

O usa variable de entorno:
```bash
# En terminal o archivo .env
REACT_APP_API_URL=http://localhost:3000/api
```

### 3. Ejecutar Desarrollo

```bash
npm run dev
```

La aplicación se abrirá en `http://localhost:5173`

### 4. Build para Producción

```bash
npm run build
```

## 📡 Estructura de Endpoints Esperada

El módulo espera los siguientes endpoints en tu backend:

```
GET    /api/divisions              → Obtener todas las divisiones
GET    /api/divisions/:id          → Obtener una división específica
POST   /api/divisions              → Crear nueva división
PUT    /api/divisions/:id          → Actualizar división
DELETE /api/divisions/:id          → Eliminar división
GET    /api/divisions/:id/subdivisions → Obtener subdivisiones
```

## 📊 Estructura de Datos Esperada

### Objeto División:

```json
{
  "id": 1,
  "name": "Dirección General",
  "parentDivision": null,
  "level": 1,
  "collaborators": 5,
  "subdivisionCount": 3,
  "ambassadors": "Juan Pérez"
}
```

### Campos:
- `id`: Número único identificador
- `name`: Nombre de la división (string) **Requerido**
- `parentDivision`: ID de la división superior (número) - Opcional
- `level`: Nivel jerárquico (número) - Opcional
- `collaborators`: Cantidad de colaboradores (número) - Opcional
- `subdivisionCount`: Total de subdivisiones (número) - Opcional
- `ambassadors`: Nombres de embajadores (string) - Opcional

## 🎨 Componentes Principales

### 1. `DivisionsModule.jsx`
Componente principal que contiene:
- Tabla con listado de divisiones
- Barra de búsqueda selectiva
- Modales CRUD
- Drawer de subdivisiones
- Acciones (Ver, Editar, Eliminar)

### 2. `divisionService.js`
Servicio que maneja todas las llamadas API:
- `getAllDivisions()` - Obtener todas
- `getDivisionById(id)` - Obtener una
- `createDivision(data)` - Crear
- `updateDivision(id, data)` - Actualizar
- `deleteDivision(id)` - Eliminar
- `getSubdivisions(divisionId)` - Obtener subdivisiones

### 3. `api.js`
Configuración centralizada de la URL del API.

## 🔍 Cómo Funciona la Búsqueda

1. Selecciona la columna en la que quieres buscar
2. Escribe el término de búsqueda
3. Los resultados se filtran en tiempo real
4. Usa el botón "X" para limpiar la búsqueda

## ↕️ Cómo Ordenar

- Haz clic en el encabezado de cualquier columna sorteable
- Haz clic nuevamente para cambiar de ascendente a descendente
- Las columnas soportan ordenamiento:
  - División (Nombre)
  - División Superior
  - Colaboradores
  - Nivel
  - Subdivisiones

## 🛠️ Personalización

### Cambiar Columnas Mostradas

En `DivisionsModule.jsx`, modifica el array `columns`:

```jsx
const columns = [
  {
    title: 'Tu Título',
    dataIndex: 'tu_campo',
    key: 'tu_campo',
    sorter: (a, b) => a.tu_campo - b.tu_campo,
  },
  // ...
];
```

### Cambiar Campos del Formulario

En el Modal del componente, añade nuevos `Form.Item`:

```jsx
<Form.Item
  name="tuCampo"
  label="Tu Etiqueta"
  rules={[
    { required: true, message: 'Mensaje de error' },
  ]}
>
  <Input placeholder="Placeholder" />
</Form.Item>
```

## 🐛 Troubleshooting

### Error: "Error fetching divisions"
- Verifica que tu backend está corriendo
- Verifica la URL del API en `src/config/api.js`
- Verifica que los endpoints están disponibles

### Error: "CORS"
- Configura CORS en tu backend
- Ejemplo con Express:
```javascript
app.use(cors({
  origin: 'http://localhost:5173',
  credentials: true
}));
```

### La tabla está vacía
- Abre la consola del navegador (F12)
- Verifica si hay errores en la pestaña Console
- Verifica que tus datos cumplen la estructura esperada

## 📦 Dependencias Utilizadas

- **React 19.2.0** - Framework
- **Vite 7.3.1** - Build tool
- **Ant Design 6.3.1** - UI Components
- **React Icons** - Iconos (incluidos en antd)

## 📝 Notas Importantes

1. Todos los campos en el formulario modal pueden ser opcionales, menos el nombre
2. La búsqueda es case-insensitive
3. El ordenamiento funciona en tiempo real sin necesidad de ir al servidor
4. Las confirmaciones de eliminación se pueden cancelar
5. Los mensajes de éxito/error aparecen automáticamente

## 🚀 Próximas Mejoras Sugeridas

- [ ] Exportar datos a CSV/Excel
- [ ] Importar divisiones desde archivo
- [ ] Validación más robusta de datos
- [ ] Paginación en el servidor (backend)
- [ ] Filtros avanzados
- [ ] Historial de cambios
- [ ] Permisos y roles
