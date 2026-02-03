#!/bin/bash

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  ANDESFIN - Instalación Automática${NC}"
echo -e "${BLUE}========================================${NC}"
echo ""

# Verificar Docker
echo -e "${YELLOW}Verificando Docker...${NC}"
if ! command -v docker &> /dev/null; then
    echo -e "${RED}❌ Docker no está instalado${NC}"
    echo -e "Instale Docker desde: https://docs.docker.com/get-docker/"
    exit 1
fi
echo -e "${GREEN}✓ Docker encontrado${NC}"

# Verificar Docker Compose
echo -e "${YELLOW}Verificando Docker Compose...${NC}"
if ! command -v docker-compose &> /dev/null; then
    echo -e "${RED}❌ Docker Compose no está instalado${NC}"
    exit 1
fi
echo -e "${GREEN}✓ Docker Compose encontrado${NC}"

echo ""
echo -e "${YELLOW}Levantando servicios con Docker Compose...${NC}"
docker-compose down -v 2>/dev/null
docker-compose up --build -d

echo ""
echo -e "${YELLOW}Esperando a que los servicios estén listos...${NC}"
sleep 10

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  ✅ INSTALACIÓN COMPLETADA${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "📍 URLs de acceso:"
echo -e "   🌐 API: ${BLUE}http://localhost:3000${NC}"
echo -e "   📚 Swagger: ${BLUE}http://localhost:3000/api-docs${NC}"
echo ""
echo -e "📊 Estado de servicios:"
docker-compose ps

echo ""
echo -e "${YELLOW}💡 Comandos útiles:${NC}"
echo -e "   Ver logs:       docker-compose logs -f"
echo -e "   Detener:        docker-compose down"
echo -e "   Reiniciar:      docker-compose restart"
echo ""
