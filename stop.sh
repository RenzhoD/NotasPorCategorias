bash
#!/bin/bash

echo "🛑 Deteniendo Notes App..."

# Colores
GREEN='\033[0;32m'
RED='\033[0;31m'
NC='\033[0m'

# Detener backend
if [ -f .backend.pid ]; then
    BACKEND_PID=$(cat .backend.pid)
    kill $BACKEND_PID 2>/dev/null
    rm .backend.pid
    echo -e "${GREEN}✅ Backend detenido${NC}"
else
    # Intentar matar por puerto
    lsof -ti:3000 | xargs kill -9 2>/dev/null
    echo -e "${GREEN}✅ Backend detenido (por puerto)${NC}"
fi

# Detener frontend
if [ -f .frontend.pid ]; then
    FRONTEND_PID=$(cat .frontend.pid)
    kill $FRONTEND_PID 2>/dev/null
    rm .frontend.pid
    echo -e "${GREEN}✅ Frontend detenido${NC}"
else
    # Intentar matar por puerto
    lsof -ti:5173 | xargs kill -9 2>/dev/null
    echo -e "${GREEN}✅ Frontend detenido (por puerto)${NC}"
fi

echo -e "${GREEN}👋 Aplicación detenida correctamente${NC}"

chmod +x stop.sh