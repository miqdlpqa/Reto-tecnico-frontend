# Guía Rápida de Edición 🎯

## 📍 Dónde Editar COLORES

### Color Azul Principal (#5B6FFF)
**Archivo**: Click derecho en la pestaña → `src/components/Layout.css`
- Busca: `#5B6FFF`
- Línea 2: Dentro de `.mandii-header { background: linear-gradient(90deg, #5B6FFF`
- Línea 51: Dentro de `.tab-button.active { color: #5B6FFF`
- Reemplaza por tu color hex (ej: `#FF6B6B`)

### Avatar Color Rojo (#FF6B6B)
**Archivo**: `src/components/Layout.jsx`
- Línea 56: `<Avatar style={{ backgroundColor: '#FF6B6B' }}>A</Avatar>`
- Cambia `#FF6B6B` por otro color

### Texto Oscuro (#333)
**Archivo**: `src/components/Layout.css`
- Línea 53: `.organization-header h2 { color: #333; }`
- Línea 67: `.tab-button { color: #666; }`

**Archivo**: `src/components/DivisionsModule.jsx`
- Línea 348: `color: '#333'` en el estilo del h2

### Fondo Gris (#f5f5f5)
**Archivo**: `src/components/Layout.css`
- Línea 38: `.app-content { background: #f5f5f5;`

---

## 🔤 Dónde Editar TIPOGRAFÍA (FUENTES)

### Logo "mandii" (20px, bold)
**Archivo**: `src/components/Layout.css`
- Línea 6-16: 
  ```css
  .mandii-logo {
    font-size: 20px;        ← Cambia el tamaño
    font-weight: bold;      ← Cambia el peso (normal, 500, 600, 700, bold)
    color: white;           ← Cambia el color
  }
  ```

### Título "Gestión de Divisiones" (20px, 500)
**Archivo**: `src/components/DivisionsModule.jsx`
- Línea 348:
  ```jsx
  <h2 style={{ 
    fontSize: '20px',       ← Cambia el tamaño
    fontWeight: '500',      ← Cambia el peso
    color: '#333'           ← Cambia el color
  }}>
  ```

### Pestañas (14px, gray)
**Archivo**: `src/components/Layout.css`
- Línea 66-71:
  ```css
  .tab-button {
    font-size: 14px;        ← Cambia el tamaño
    color: #666;            ← Cambia el color
  }
  
  .tab-button.active {
    color: #5B6FFF;         ← Color cuando está activo
  }
  ```

### Fuente Global (Toda la App)
**Archivo**: `src/index.css` (Agregar al final)
```css
body {
  font-family: 'Arial', sans-serif;  ← Cambia la familia de fuente
  font-size: 14px;                   ← Cambia el tamaño global
}
```

---

## 📋 Tabla de Equivalencias de Tamaños

| Tamaño | Uso |
|--------|-----|
| 12px | Texto pequeño, ayuda |
| 14px | Texto estándar (actual) |
| 16px | Subtítulos |
| 18px | Títulos pequeños |
| 20px | Títulos principales (actual) |
| 24px | Encabezados grandes |
| 28px | Títulos de página |

---

## 📋 Tabla de Pesos de Fuente

| Peso | Nombre | Uso |
|------|--------|-----|
| 300 | Light | Texto ligero |
| 400 | Normal | Texto estándar |
| 500 | Medium | Semi-bold (actual para título) |
| 600 | Semi-Bold | Botones, énfasis |
| 700 | Bold | Títulos fuertes |
| 900 | Black | Títulos muy fuertes |

---

## 🔗 Links Rápidos a Archivos

Haz click en los links y el archivo se abrirá:

### Archivos de Estilo
- [Layout.css](./src/components/Layout.css) ← Estilos del header, navbar, tabs
- [DivisionsModule.jsx](./src/components/DivisionsModule.jsx) ← Título, tabla, búsqueda
- [index.css](./src/index.css) ← Estilos globales

### Archivos de Lógica
- [Layout.jsx](./src/components/Layout.jsx) ← Dropdown usuario, estructura
- [App.jsx](./src/App.jsx) ← Configuración de la app

---

## 🎨 Paleta Sugerida de Colores

```css
/* Azules */
#5B6FFF - Primario actual ✓
#1890FF - Azul Ant Design
#40A9FF - Azul claro

/* Rojos */
#FF6B6B - Rojo avatar actual ✓
#FF4D4F - Rojo errores
#FF7A45 - Naranja

/* Grises */
#333333 - Texto oscuro
#666666 - Texto medio
#999999 - Texto claro
#F5F5F5 - Fondo claro

/* Verdes */
#52C41A - Éxito
#73D13D - Verde claro

/* Otros */
#FAAD14 - Advertencia (amarillo)
#1890FF - Información (azul)
#FFFFFF - Blanco
#000000 - Negro
```

---

## 💡 Cambios Más Comunes

### "Quiero cambiar el azul principal por otro color"
1. Abre: `src/components/Layout.css`
2. Reemplaza todos los `#5B6FFF` con tu color
3. Guarda el archivo
4. La app se actualiza automáticamente 🔄

**Dónde aparece**: Header, botones activos, bordes de tabs

---

### "Quiero letra más grande"
1. Abre: `src/components/DivisionsModule.jsx`
2. Línea 348: Cambia `fontSize: '20px'` a `fontSize: '24px'`
3. Si quieres más bold, cambia `fontWeight: '500'` a `fontWeight: '700'`
4. Guarda - Se actualiza automáticamente

---

### "El logo es muy pequeño"
1. Abre: `src/components/Layout.css`
2. Línea 6: Cambia `font-size: 20px;` a `font-size: 24px;` o más
3. Guarda - Se actualiza al instante

---

### "Quiero cambiar la fuente de toda la app"
1. Abre: `src/index.css`
2. Agrega al final:
   ```css
   body {
     font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
   }
   ```
3. Guarda - Toda la app usa la nueva fuente

---

## 🔄 Cambios se Aplican Automáticamente

✅ **No necesitas reiniciar el servidor**
✅ **No necesitas hacer npm run build**
✅ **Solo guarda el archivo y mira el navegador**

Vite tiene "Hot Module Replacement" (HMR) que recarga automáticamente los cambios.

---

## 🆘 Si Algo Sale Mal

### "Aparece un error rojo"
1. Abre DevTools (F12)
2. Mira la pestaña "Console"
3. Lee el error
4. Revisa que toda la sintaxis CSS sea correcta
5. Verifica que no metiste caracteres especiales accidentalmente

### "El servidor se detuvo"
1. Abre la terminal
2. Escribe: `npm run dev`
3. Presiona Enter
4. Espera a que diga "VITE v7.3.1 ready in..."

---

## 📞 Valores Hexadecimales Comunes

```
#000000 - Negro puro
#FFFFFF - Blanco puro
#FF0000 - Rojo puro
#00FF00 - Verde puro
#0000FF - Azul puro

#808080 - Gris 50%
#C0C0C0 - Gris claro
#FFD700 - Oro
#FFA500 - Naranja
#800080 - Púrpura
```

Usa https://htmlcolorcodes.com/ para encontrar más colores

---

**¡Listo para editar! 🚀**
