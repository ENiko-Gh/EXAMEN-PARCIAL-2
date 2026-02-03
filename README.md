# 🏦 AndesFin - Microservicio de Microinversiones

## 📋 Examen Parcial 2

## Alumno  
## EDISON NICOLAS GUAMIALAMA HARO 

**AndesFin** es una plataforma digital de microinversiones para clientes minoristas que desean invertir montos pequeños sin requerir asesoría financiera presencial. El sistema integra productos de distintos aliados financieros (bancos, cooperativas, brokers) y los presenta como un catálogo de oportunidades con condiciones variables.

Este microservicio implementa un **algoritmo de optimización de inversión** que maximiza las ganancias del usuario respetando su capital disponible, proporcionando transparencia total del cálculo y persistiendo cada simulación para auditoría.

---

## 🚀 Tecnologías Utilizadas

### Backend
- **Node.js** 20 LTS
- **NestJS** 10.3 - Framework progresivo de Node.js
- **TypeScript** 5.3 - Superset tipado de JavaScript
- **TypeORM** 0.3.19 - ORM para TypeScript/JavaScript

### Base de Datos
- **MySQL** 16 - Base de datos relacional
- **UUID** - Identificadores únicos universales

### Documentación
- **Swagger/OpenAPI** - Documentación automática de API

### DevOps
- **Docker** - Contenedorización
- **Docker Compose** - Orquestación de contenedores

---

## 🏗️ Arquitectura del Sistema

```
┌─────────────────────────────────────────────────────────┐
│                    CLIENTE (REST API)                    │
│          http://localhost:3000/api-docs (Swagger)       │
└──────────────────────┬──────────────────────────────────┘
                       │
                       ▼
┌─────────────────────────────────────────────────────────┐
│                  ANDESFIN BACKEND                        │
│                    (NestJS + TypeScript)                │
│                                                           │
│  ┌────────────────────────────────────────────────────┐ │
│  │  Controllers                                        │ │
│  │  • UsuarioController                                │ │
│  │  • ProductoController                               │ │
│  │  • SimulacionController                            │ │
│  └──────────────┬──────────────────────────────────────┘ │
│                 │                                         │
│  ┌──────────────▼───────────────────────────────────┐  │
│  │  Services (Business Logic)                        │  │
│  │  • UsuarioService (CRUD)                          │  │
│  │  • ProductoService (CRUD)                         │  │
│  │  • SimulacionService (Algoritmo Optimización)   │  │
│  └──────────────┬───────────────────────────────────┘  │
│                 │                                         │
│  ┌──────────────▼───────────────────────────────────┐  │
│  │  Repositories (Data Access)                      │  │
│  │  • TypeORM Repository Pattern                    │  │
│  └──────────────┬───────────────────────────────────┘  │
└─────────────────┼──────────────────────────────────────┘
                  │
                  ▼
┌─────────────────────────────────────────────────────────┐
│                 POSTGRESQL DATABASE                      │
│  • usuarios (UUID, nombre, email, capital)              │
│  • productos_financieros (UUID, nombre, costo, retorno) │
│  • simulaciones (UUID, JSON, capital, ganancia)         │
└─────────────────────────────────────────────────────────┘
```
![alt text](<img/bsase de datos.png>)


![alt text](img/Simulacion.png)
---

## 📁 Estructura del Proyecto

```
andesfin-microservice/
├── src/
│   ├── entities/               # Entidades TypeORM
│   │   ├── usuario.entity.ts
│   │   ├── producto-financiero.entity.ts
│   │   └── simulacion.entity.ts
│   │
│   ├── dtos/                   # Data Transfer Objects
│   │   ├── usuario.dto.ts
│   │   ├── producto.dto.ts
│   │   ├── simulacion-request.dto.ts
│   │   └── simulacion-response.dto.ts
│   │
│   ├── services/              # Lógica de negocio
│   │   ├── usuario.service.ts
│   │   ├── producto.service.ts
│   │   └── simulacion.service.ts
│   │
│   ├── controllers/           # Controladores REST
│   │   ├── usuario.controller.ts
│   │   ├── producto.controller.ts
│   │   └── simulacion.controller.ts
│   │
│   ├── app.module.ts          # Módulo principal
│   └── main.ts                # Punto de entrada
│
├── database/
│   └── scripts/               # Scripts SQL de inicialización
│       ├── 01-create-tables.sql
│       └── 02-insert-data.sql
│
├── docker-compose.yml         # Orquestación Docker
├── Dockerfile                 # Imagen Docker del backend
├── package.json               # Dependencias Node.js
├── tsconfig.json             # Configuración TypeScript
├── .env                      # Variables de entorno
└── README.md                 # Este archivo
```
![alt text](img/prueba1.png)
![alt text](img/simulacion2.png)



![alt text](<img/producto seleccionado.png>)
---

## ⚙️ Instalación y Ejecución

### Prerrequisitos


- **Docker Compose** 2.0+ (incluido con Docker Desktop)
- **Git** (para clonar el repositorio)

### Pasos de Instalación

#### 1. Clonar el repositorio

```bash
git clone <url-del-repositorio>
cd andesfin-microservice
```

#### 2. Levantar el sistema con Docker Compose

```bash
# Construir y levantar todos los servicios
docker-compose up --build -d

# Verificar que los servicios estén corriendo
docker-compose ps
```

**Salida esperada:**
```
NAME                IMAGE                    STATUS         PORTS
andesfin-api        andesfin-backend         Up 30 seconds  0.0.0.0:3000->3000/tcp
andesfin-db         postgres:16-alpine       Up 30 seconds  0.0.0.0:5432->5432/tcp
```

#### 3. Verificar logs

```bash
# Ver logs del backend
docker-compose logs backend

# Ver logs de PostgreSQL
docker-compose logs postgres

# Seguir logs en tiempo real
docker-compose logs -f
```

#### 4. Acceder a la aplicación

- **API Backend**: http://localhost:3000
- **Swagger UI**: http://localhost:3000/api-docs
- **PostgreSQL**: localhost:5432 (usuario: `andesfin`, contraseña: `andesfin123`)

---

## 📚 Endpoints de la API

### 1. Usuarios

#### `GET /usuarios`
Lista todos los usuarios registrados en el sistema.

**Response:**
```json
[
  {
    "id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "nombre": "Juan Pérez",
    "email": "juan.perez@email.com",
    "capital_disponible": 5000.00
  }
]
```

#### `GET /usuarios/{id}`
Obtiene un usuario específico por ID.

---

### 2. Productos Financieros

#### `GET /productos`
Lista todos los productos financieros activos.

**Response:**
```json
[
  {
    "id": "c3d4e5f6-g7h8-9012-cdef-345678901234",
    "nombre": "Fondo Acciones Tech",
    "descripcion": "Fondo de inversión en acciones tecnológicas",
    "costo": 1000.00,
    "porcentaje_retorno": 8.50,
    "activo": true
  }
]
```

---

### 3. Simulaciones de Inversión

#### `POST /simulaciones`
Realiza una simulación de inversión optimizada.

**Request Body:**
```json
{
  "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "capital_disponible": 3000.00,
  "productos": [
    {
      "nombre": "Fondo Acciones Tech",
      "precio": 1000.00,
      "porcentaje_ganancia": 8.50
    },
    {
      "nombre": "ETF Global",
      "precio": 1500.00,
      "porcentaje_ganancia": 12.00
    }
  ]
}
```

**Response (Éxito):**
```json
{
  "id": "f6g7h8i9-j0k1-2345-fghi-678901234567",
  "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
  "fecha_simulacion": "2024-01-15T10:30:00Z",
  "capital_disponible": 3000.00,
  "productos_seleccionados": [
    {
      "nombre": "ETF Global",
      "precio": 1500.00,
      "porcentaje_ganancia": 12.00,
      "ganancia_esperada": 180.00
    },
    {
      "nombre": "Fondo Acciones Tech",
      "precio": 1000.00,
      "porcentaje_ganancia": 8.50,
      "ganancia_esperada": 85.00
    }
  ],
  "costo_total": 2500.00,
  "capital_restante": 500.00,
  "ganancia_total": 265.00,
  "retorno_total_porcentaje": 10.60,
  "eficiencia_capital": 83.33,
  "mensaje": "Simulación exitosa con ganancias óptimas"
}
```

**Response (Fondos Insuficientes):**
```json
{
  "error": "Fondos insuficientes",
  "detalle": "El capital disponible ($500.00) es insuficiente...",
  "capital_disponible": 500.00,
  "producto_mas_barato": 1200.00,
  "diferencia_necesaria": 700.00,
  "recomendacion": "Aumente su capital o consulte productos con menor inversión mínima."
}
```

#### `GET /simulaciones/{usuarioId}`
Consulta el historial de simulaciones de un usuario.

**Response:**
```json
[
  {
    "id": "f6g7h8i9-j0k1-2345-fghi-678901234567",
    "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "fecha_simulacion": "2024-01-15T10:30:00Z",
    "capital_disponible": 3000.00,
    "ganancia_total": 265.00,
    "cantidad_productos": 2,
    "retorno_porcentaje": 10.60
  }
]
```
![alt text](<img/AndesFin API.png>)

![alt text](<img/base de datos .png>)


![alt text](img/simulacion2.png)
---

## 🧮 Algoritmo de Optimización

El servicio de simulación implementa un algoritmo de optimización basado en el **problema de la mochila (Knapsack Problem)** adaptado para maximizar ganancias:

### Proceso de Cálculo

1. **Filtrado de productos viables**: Se eliminan productos cuyo costo excede el capital disponible.

2. **Cálculo de eficiencia**: Para cada producto se calcula:
   ```
   Eficiencia = Porcentaje de Ganancia / Precio
   Ganancia Unitaria = (Precio × Porcentaje) / 100
   ```

3. **Ordenamiento**: Los productos se ordenan por eficiencia (descendente).

4. **Selección Greedy**: Se seleccionan productos mientras haya capital disponible, priorizando los de mayor eficiencia.

5. **Cálculo de métricas**:
   ```
   Ganancia Total = Σ(ganancia unitaria de cada producto seleccionado)
   Retorno Total % = (Ganancia Total / Costo Total) × 100
   Eficiencia Capital = (Costo Total / Capital Disponible) × 100
   ```

### Ejemplo de Cálculo

**Entrada:**
- Capital: $3,000
- Productos:
  - ETF Global: $1,500 (12% retorno) → Ganancia: $180
  - Fondo Tech: $1,000 (8.5% retorno) → Ganancia: $85
  - Bonos AAA: $500 (5.25% retorno) → Ganancia: $26.25

**Eficiencias:**
1. ETF Global: 12 / 1500 = 0.008
2. Fondo Tech: 8.5 / 1000 = 0.0085  ⭐ Mayor eficiencia
3. Bonos AAA: 5.25 / 500 = 0.0105  ⭐⭐ Mayor eficiencia

**Proceso:**
1. Seleccionar Bonos AAA ($500) → Capital restante: $2,500
2. Seleccionar Fondo Tech ($1,000) → Capital restante: $1,500
3. Seleccionar ETF Global ($1,500) → Capital restante: $0

**Resultado:**
- Costo Total: $3,000
- Ganancia Total: $291.25
- Retorno: 9.71%
- Eficiencia Capital: 100%

---

## 🎯 Patrones de Diseño Implementados

### 1. DTO Pattern (Data Transfer Objects)
Separa la representación de datos entre capas, evitando exponer entidades directamente.

**Ejemplo:**
```typescript
// DTO para request
export class SimulacionRequestDTO {
  usuario_id: string;
  capital_disponible: number;
  productos: ProductoCandidatoDTO[];
}

// DTO para response
export class SimulacionResponseDTO {
  id: string;
  productos_seleccionados: ProductoSeleccionadoDTO[];
  ganancia_total: number;
  // ...
}
```

### 2. Repository Pattern
Abstrae el acceso a datos mediante TypeORM, permitiendo cambiar la implementación sin afectar la lógica de negocio.

**Ejemplo:**
```typescript
@Injectable()
export class UsuarioService {
  constructor(
    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}
}
```

### 3. Service Pattern
Encapsula la lógica de negocio compleja, separándola de los controladores.

**Ejemplo:**
```typescript
@Injectable()
export class SimulacionService {
  async simular(request: SimulacionRequestDTO) {
    // Lógica de optimización aquí
  }
}
```

---

## 🗄️ Modelo de Datos

### Tabla: `usuarios`
```sql
id                  UUID PRIMARY KEY
nombre              VARCHAR(255)
email               VARCHAR(255) UNIQUE
capital_disponible  DECIMAL(10,2)
created_at          TIMESTAMP
updated_at          TIMESTAMP
```

### Tabla: `productos_financieros`
```sql
id                  UUID PRIMARY KEY
nombre              VARCHAR(255)
descripcion         TEXT
costo               DECIMAL(10,2)
porcentaje_retorno  DECIMAL(5,2)
activo              BOOLEAN
created_at          TIMESTAMP
updated_at          TIMESTAMP
```

### Tabla: `simulaciones`
```sql
id                          UUID PRIMARY KEY
usuario_id                  UUID (FK → usuarios)
fecha_simulacion            TIMESTAMP
capital_disponible          DECIMAL(10,2)
costo_total                 DECIMAL(10,2)
capital_restante            DECIMAL(10,2)
ganancia_total              DECIMAL(10,2)
retorno_total_porcentaje    DECIMAL(5,2)
eficiencia_capital          DECIMAL(5,2)
mensaje                     TEXT
productos_seleccionados     JSONB
created_at                  TIMESTAMP
```

---

## 🧪 Pruebas con cURL

### Listar usuarios
```bash
curl http://localhost:3000/usuarios
```

### Listar productos
```bash
curl http://localhost:3000/productos
```

### Realizar simulación
```bash
curl -X POST http://localhost:3000/simulaciones \
  -H "Content-Type: application/json" \
  -d '{
    "usuario_id": "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
    "capital_disponible": 3000.00,
    "productos": [
      {
        "nombre": "ETF Global",
        "precio": 1500.00,
        "porcentaje_ganancia": 12.00
      },
      {
        "nombre": "Fondo Acciones Tech",
        "precio": 1000.00,
        "porcentaje_ganancia": 8.50
      }
    ]
  }'
```

### Consultar simulaciones de un usuario
```bash
curl http://localhost:3000/simulaciones/a1b2c3d4-e5f6-7890-abcd-ef1234567890
```

---

## 🛠️ Comandos Útiles

### Docker Compose

```bash
# Levantar servicios
docker-compose up -d

# Ver logs
docker-compose logs -f backend

# Detener servicios
docker-compose down

# Detener y eliminar volúmenes (⚠️ elimina datos)
docker-compose down -v

# Reconstruir imágenes
docker-compose up --build
```

### PostgreSQL (dentro del contenedor)

```bash
# Acceder a PostgreSQL
docker exec -it andesfin-db psql -U andesfin -d andesfin_db

# Comandos útiles en psql:
\dt              # Listar tablas
\d usuarios      # Describir tabla
SELECT * FROM usuarios;
```

---

## 📊 Datos Precargados

Al levantar el sistema, se insertan automáticamente:

### 7 Usuarios
- Juan Pérez ($5,000)
- María García ($8,000)
- Carlos López ($500)
- Ana Martínez ($4,000)
- Luis Rodríguez ($10,000)
- Patricia Sánchez ($3,000)
- Roberto Torres ($1,500)

### 10 Productos Financieros
1. Fondo Acciones Tech - $1,000 (8.50%)
2. Bonos Corporativos AAA - $500 (5.25%)
3. ETF Global - $1,500 (12.00%)
4. Fondo de Dividendos - $800 (6.75%)
5. Bonos del Tesoro - $1,200 (4.50%)
6. Fondo Conservador - $600 (3.25%)
7. Fondo Premium - $3,000 (15.00%)
8. Acciones Blue Chip - $1,200 (9.50%)
9. Cuenta de Ahorro - $0 (1.50%)
10. Fondos Indexados - $750 (7.25%)

---

## 🔍 Troubleshooting

### Error: Puerto 3000 ya en uso
```bash
# Detener proceso en puerto 3000
lsof -ti:3000 | xargs kill -9

# O cambiar puerto en docker-compose.yml
ports:
  - "3001:3000"
```

### Error: PostgreSQL no inicia
```bash
# Ver logs detallados
docker-compose logs postgres

# Reiniciar servicio
docker-compose restart postgres
```

### Los datos no se insertan
```bash
# Verificar que los scripts se ejecutaron
docker-compose logs postgres | grep "Datos iniciales"

# Ejecutar scripts manualmente
docker exec -it andesfin-db psql -U andesfin -d andesfin_db -f /docker-entrypoint-initdb.d/01-create-tables.sql
```

---

## 📝 Licencia

Este proyecto es parte de una actividad académica de la Universidad de las Fuerzas Armadas ESPE.

---

## 👥 Autor

**Nombre del Estudiante**  
Universidad de las Fuerzas Armadas ESPE  
Arquitectura de Software - 2026

---

## 📞 Soporte

Para reportar problemas o hacer preguntas:
- Crear un issue en GitHub
- Contactar al docente: Geovanny Cudco

---

**✅ Proyecto listo para evaluación**  
**🚀 Desarrollado con NestJS + PostgreSQL + Docker**
