#!/bin/bash
# Script para crear estructura del proyecto AndesFin

# Colores
GREEN='\033[0;32m'
BLUE='\033[0;34m'
NC='\033[0m'

echo -e "${BLUE}========================================${NC}"
echo -e "${BLUE}  CREANDO PROYECTO ANDESFIN${NC}"
echo -e "${BLUE}========================================${NC}"

# Directorio base
BASE_DIR="/home/claude/andesfin-microservice"
cd $BASE_DIR

# Crear estructura backend (NestJS)
echo -e "${GREEN}✓${NC} Creando estructura backend..."
mkdir -p src/{entities,dtos,services,controllers,config,repositories}
mkdir -p src/config
mkdir -p database/scripts
mkdir -p test

# Crear estructura Docker
echo -e "${GREEN}✓${NC} Creando configuración Docker..."

# Crear archivos base
touch .env
touch .gitignore
touch docker-compose.yml
touch Dockerfile
touch README.md
touch package.json
touch tsconfig.json
touch .env.example

# Archivos SQL
touch database/scripts/01-create-tables.sql
touch database/scripts/02-insert-data.sql

# Entidades
touch src/entities/usuario.entity.ts
touch src/entities/producto-financiero.entity.ts
touch src/entities/simulacion.entity.ts

# DTOs
touch src/dtos/usuario.dto.ts
touch src/dtos/producto.dto.ts
touch src/dtos/simulacion-request.dto.ts
touch src/dtos/simulacion-response.dto.ts

# Services
touch src/services/usuario.service.ts
touch src/services/producto.service.ts
touch src/services/simulacion.service.ts

# Controllers
touch src/controllers/usuario.controller.ts
touch src/controllers/producto.controller.ts
touch src/controllers/simulacion.controller.ts

# Config
touch src/config/database.config.ts
touch src/config/swagger.config.ts

# App principal
touch src/app.module.ts
touch src/main.ts

echo -e "${GREEN}✓${NC} Estructura creada exitosamente!"
echo -e "${BLUE}========================================${NC}"

tree -L 3 $BASE_DIR
