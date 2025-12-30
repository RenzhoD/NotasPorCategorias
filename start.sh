#!/bin/bash

echo "🚀 Iniciando Notes App..."
echo ""

# Colores para la salida
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m'

# Verificar si Node.js está instalado
if ! command -v node &> /dev/null; then
    echo -e "${RED}❌ Node.js no está instalado.${NC}"
    exit 1
fi

echo -e "${BLUE}📦 Node.js: $(node --version)${NC}"
echo -e "${BLUE}📦 npm: $(npm --version)${NC}"
echo ""

# Instalar dependencias del backend si es necesario
if [ ! -d "backend/node_modules" ]; then
    echo -e "${BLUE}📦 Instalando dependencias del backend...${NC}"
    cd backend && npm install && cd ..
    echo -e "${GREEN}✅ Dependencias del backend instaladas${NC}"
fi

# Instalar dependencias del frontend si es necesario
if [ ! -d "frontend/node_modules" ]; then
    echo -e "${BLUE}📦 Instalando dependencias del frontend...${NC}"
    cd frontend && npm install && cd ..
    echo -e "${GREEN}✅ Dependencias del frontend instaladas${NC}"
fi

# Verificar archivos .env
if [ ! -f "backend/.env" ]; then
    echo -e "${RED}❌ No se encontró backend/.env${NC}"
    exit 1
fi

if [ ! -f "frontend/.env" ]; then
    echo "VITE_API_URL=http://localhost:3000" > frontend/.env
    echo -e "${GREEN}✅ Archivo frontend/.env creado${NC}"
fi

echo ""
echo -e "${BLUE}🔄 Iniciando servicios...${NC}"
echo ""

# Iniciar backend
echo -e "${BLUE}🚀 Iniciando backend...${NC}"
cd backend
npm run start:dev > ../backend.log 2>&1 &
BACKEND_PID=$!
cd ..

sleep 5

# Iniciar frontend
echo -e "${BLUE}🚀 Iniciando frontend...${NC}"
cd frontend
npm run dev > ../frontend.log 2>&1 &
FRONTEND_PID=$!
cd ..

sleep 3

echo ""
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo -e "${GREEN}🎉 Aplicación iniciada correctamente!${NC}"
echo -e "${GREEN}━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━${NC}"
echo ""
echo -e "${BLUE}📝 Frontend:${NC} http://localhost:5173"
echo -e "${BLUE}🔌 Backend API:${NC} http://localhost:3000"
echo ""
echo -e "${BLUE}Para detener, presiona Ctrl+C${NC}"
echo ""

echo $BACKEND_PID > .backend.pid
echo $FRONTEND_PID > .frontend.pid

cleanup() {
    echo ""
    echo -e "${BLUE}🛑 Deteniendo servicios...${NC}"
    [ -f .backend.pid ] && kill $(cat .backend.pid) 2>/dev/null && rm .backend.pid
    [ -f .frontend.pid ] && kill $(cat .frontend.pid) 2>/dev/null && rm .frontend.pid
    echo -e "${GREEN}👋 Aplicación detenida${NC}"
    exit 0
}

trap cleanup SIGINT SIGTERM
wait