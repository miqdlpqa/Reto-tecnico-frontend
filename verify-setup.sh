#!/bin/bash
# Verificación final del proyecto

echo "🔍 VERIFICACIÓN FINAL - Módulo de Divisiones"
echo "==========================================="
echo ""

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Contador
TOTAL=0
PASSED=0

# Función para chequear archivos
check_file() {
  local file=$1
  local desc=$2
  
  TOTAL=$((TOTAL + 1))
  
  if [ -f "$file" ]; then
    echo -e "${GREEN}✓${NC} $desc"
    PASSED=$((PASSED + 1))
  else
    echo -e "${RED}✗${NC} $desc - $file no existe"
  fi
}

# Función para chequear directorios
check_dir() {
  local dir=$1
  local desc=$2
  
  TOTAL=$((TOTAL + 1))
  
  if [ -d "$dir" ]; then
    echo -e "${GREEN}✓${NC} $desc"
    PASSED=$((PASSED + 1))
  else
    echo -e "${RED}✗${NC} $desc - $dir no existe"
  fi
}

echo "📁 Verificando estructura de directorios..."
check_dir "src/components" "Carpeta components"
check_dir "src/services" "Carpeta services"
check_dir "src/config" "Carpeta config"
check_dir "src/mocks" "Carpeta mocks"
echo ""

echo "📄 Verificando archivos de componentes..."
check_file "src/components/DivisionsModule.jsx" "DivisionsModule.jsx"
echo ""

echo "📄 Verificando archivos de servicios..."
check_file "src/services/divisionService.js" "divisionService.js"
echo ""

echo "📄 Verificando archivos de configuración..."
check_file "src/config/api.js" "api.js"
echo ""

echo "📄 Verificando archivos raíz actualizados..."
check_file "src/App.jsx" "App.jsx (actualizado)"
check_file "src/App.css" "App.css (actualizado)"
check_file "src/index.css" "index.css (actualizado)"
echo ""

echo "📚 Verificando documentación..."
check_file "INDEX.md" "🗂️ Índice de documentación"
check_file "QUICK_START.md" "⚡ Guía de inicio rápido"
check_file "DIVISION_MODULE_README.md" "📖 Documentación completa"
check_file "ENDPOINTS_ESPERADOS.md" "🔌 Especificación de API"
check_file "API_TESTING.md" "🧪 Guía de pruebas"
check_file "ARCHITECTURE.md" "🏗️ Documentación de arquitectura"
check_file "CHANGES_SUMMARY.md" "📋 Resumen de cambios"
echo ""

echo "==========================================="
echo -e "Resultados: ${GREEN}${PASSED}/${TOTAL}${NC} verificaciones pasadas"
echo ""

if [ $PASSED -eq $TOTAL ]; then
  echo -e "${GREEN}✅ VERIFICACIÓN SATISFACTORIA${NC}"
  echo ""
  echo "Próximos pasos:"
  echo "1. Lee INDEX.md para elegir documentación según tu rol"
  echo "2. Ejecuta: npm run dev"
  echo "3. Implementa tu backend según ENDPOINTS_ESPERADOS.md"
  echo "4. Actualiza URL en src/config/api.js"
  echo ""
  exit 0
else
  echo -e "${RED}❌ VERIFICACIÓN INCOMPLETA${NC}"
  echo ""
  echo "Verifica los archivos faltantes listados arriba"
  echo ""
  exit 1
fi
