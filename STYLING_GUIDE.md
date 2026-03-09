# Guía de Edición de Colores y Tipografía

## 📋 Índice
1. [Colores Principales](#colores-principales)
2. [Tipografía (Fuentes)](#tipografía-fuentes)
3. [Ubicación de Archivos de Estilos](#ubicación-de-archivos-de-estilos)

---

## 🎨 Colores Principales

### 1. Color Azul Principal del Header (#5B6FFF)
**Ubicación**: `src/components/Layout.css`

```css
.mandii-header {
  background: linear-gradient(90deg, #5B6FFF 0%, #5B6FFF 100%);
}

/* Tabs activos también usan este color */
.tab-button.active {
  color: #5B6FFF;
  border-bottom: 2px solid #5B6FFF;
}
```

**Para cambiar**: Reemplaza `#5B6FFF` por tu color preferido en ambos lugares.

---

### 2. Colores de Texto
**Ubicación**: `src/components/Layout.css` y `src/components/DivisionsModule.jsx`

- **Texto oscuro (encabezados)**: `#333`
- **Texto gris (secundario)**: `#666` y `#999`
- **Texto blanco (header)**: `white`
- **Color de enlace (Ant Design)**: `#1890ff` (por defecto de Ant Design)

**Archivo**: `src/components/Layout.css`
```css
.organization-header h2 {
  color: #333;
}

.tab-button {
  color: #666;
}
```

---

### 3. Avatar del Usuario (Rojo)
**Ubicación**: `src/components/Layout.jsx` (línea ~56)

```jsx
<Avatar style={{ backgroundColor: '#FF6B6B' }}>A</Avatar>
```

**Para cambiar**: Modifica `#FF6B6B` al color que prefieras.

---

### 4. Fondo General
**Ubicación**: `src/components/Layout.css`

- **Fondo claro**: `#f5f5f5` (en `.app-content`)
- **Fondo blanco**: `white` (Cards y secciones)
- **Bordes**: `#e8e8e8`

---

## 🔤 Tipografía (Fuentes)

### 1. Fuente del Logo "mandii"
**Ubicación**: `src/components/Layout.css`

```css
.mandii-logo {
  font-size: 20px;
  font-weight: bold;
  color: white;
}

.mandii-logo-right {
  font-size: 16px;
  font-weight: bold;
  color: #000;
}
```

**Para cambiar**:
- `font-size`: Aumenta/disminuye el tamaño (20px → 24px para más grande)
- `font-weight`: Cambia a `normal`, `500`, `600`, `bold`, `900`

---

### 2. Tipografía del Título "Gestión de Divisiones"
**Ubicación**: `src/components/DivisionsModule.jsx` (línea ~348)

```jsx
<h2 style={{ margin: 0, fontSize: '20px', fontWeight: '500', color: '#333' }}>
  Gestión de Divisiones
</h2>
```

**Propiedades editables**:
- `fontSize`: Tamaño (ej: '16px', '24px', '28px')
- `fontWeight`: Peso (ej: '400', '500', '600', '700')
- `color`: Color (ej: '#333', '#000', '#5B6FFF')
- `fontFamily`: Familia de fuente (solo si agregas CSS global)

---

### 3. Tipografía de las Pestañas
**Ubicación**: `src/components/Layout.css`

```css
.tab-button {
  font-size: 14px;
  color: #666;
}

.tab-button.active {
  color: #5B6FFF;
  border-bottom: 2px solid #5B6FFF;
}
```

**Para cambiar**:
- `font-size`: Tamaño (14px → 12px o 16px)
- Agrega `font-weight: 500;` para hacerlo más bold

---

### 4. Tipografía de Etiquetas en la Tabla
Los encabezados de columna usan estilos por defecto de Ant Design.

**Para personalizar globalmente**, edita `src/index.css`:

```css
/* Agregar al final del archivo */
body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
  font-size: 14px;
}

h1, h2, h3, h4, h5, h6 {
  font-family: 'Roboto', sans-serif;
}
```

---

## 📁 Ubicación de Archivos de Estilos

```
frontend/
├── src/
│   ├── components/
│   │   ├── Layout.jsx          ← Colores y tipografía del header
│   │   ├── Layout.css          ← Estilos del header y tabs
│   │   ├── DivisionsModule.jsx ← Título de Gestión y filtros
│   │   └── DivisionsModule.css ← (si existe) estilos del módulo
│   ├── App.jsx                 ← Configuración general
│   ├── App.css                 ← Estilos globales
│   └── index.css               ← Estilos globales del proyecto
```

---

## 🔧 Cambios Comunes

### Cambiar el Color Principal de Toda la App
1. Abre `src/components/Layout.css`
2. Busca `#5B6FFF`
3. Reemplázalo por tu color (ej: `#FF6B6B`)

**Archivos a modificar**:
- `Layout.css` → `.mandii-header` y `.tab-button.active`
- `DivisionsModule.jsx` → Si quieres cambiar el botón "Nueva División"

---

### Cambiar la Tipografía Global
**Opción 1**: Editar `src/index.css`
```css
body {
  font-family: 'Arial', sans-serif; /* Cambiar fuente */
  font-size: 15px; /* Cambiar tamaño global */
}
```

**Opción 2**: Usar ConfigProvider de Ant Design en `src/App.jsx`
```jsx
import { ConfigProvider } from 'antd';

<ConfigProvider
  theme={{
    token: {
      fontFamily: 'Roboto, sans-serif',
      fontSize: 14,
    },
  }}
>
  {/* Tu app aquí */}
</ConfigProvider>
```

---

### Cambiar el Tamaño del Header
**Ubicación**: `src/components/Layout.css`

```css
.mandii-header {
  padding: 0 24px !important; /* Espaciado horizontal */
  height: 64px; /* Agregaesta línea para cambiar altura */
}
```

---

## 💡 Notas Importantes

1. **Ant Design Theming**: Este proyecto usa Ant Design. Para cambios más profundos, usa ConfigProvider
2. **Los colores hexadecimales**: Deben empezar con `#` (ej: `#5B6FFF`)
3. **Unidades de medida**: Usa `px` para píxeles, `em` para relativos
4. **Los cambios se reflejan instantáneamente** en el navegador (Vite hot reload)

---

## 🎨 Paleta de Colores Sugerida

```
Primario:    #5B6FFF (azul actual)
Secundario:  #FF6B6B (rojo del avatar)
Éxito:       #52C41A (verde Ant Design)
Error:       #F5222D (rojo Ant Design)
Advertencia: #FAAD14 (naranja Ant Design)
Texto:       #333333 (oscuro)
Fondo:       #F5F5F5 (gris claro)
```

---

**¿Necesitas más ayuda?** Abre el DevTools del navegador (F12) e inspecciona los elementos para ver exactamente qué estilos se aplican.
