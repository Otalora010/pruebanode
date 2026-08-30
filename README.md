# Workspace Reservations API

Simulacro de prueba de desempeño Backend.

## Tecnologías

- Node.js
- Express
- TypeScript
- PostgreSQL
- Sequelize ORM
- JWT
- Swagger
- Git

## Arquitectura

```text
Request
  ↓
Routes
  ↓
Middlewares
  ↓
Controllers
  ↓
Services
  ↓
Repositories
  ↓
Sequelize
  ↓
PostgreSQL
```

## Requisitos

- Node.js
- PostgreSQL
- npm

## Instalación

```bash
npm install
```

Copia `.env.example` como `.env` y configura PostgreSQL.

Crea una base de datos llamada:

```text
workspace_db
```

## Desarrollo

```bash
npm run dev
```

## Compilar

```bash
npm run build
```

## Producción

```bash
npm start
```

## Seeders

Con la base de datos configurada:

```bash
npm run seed
```

Se crean:

- 1 usuario ADMIN
- 1 usuario USER
- 3 espacios

Credenciales:

```text
admin@demo.com / Admin123*
user@demo.com / User123*
```

## Swagger

Con el servidor ejecutándose:

```text
http://localhost:3000/api/docs
```

## Estilo de código — módulos con funciones

Los modelos Sequelize se mantienen como clases (`class User extends Model`) por ser el patrón tipado de Sequelize.

En cambio, `repositories/`, `services/` y `controllers/` están implementados como **módulos de funciones exportadas** (sin clases ni `new`). Ejemplo:

```ts
// repositories/UserRepository.ts
export function createUser(data: ...) { return User.create(data); }
export function findAllUsers() { return User.findAll({ attributes: { exclude: ["password"] } }); }

// services/UserService.ts
import * as userRepository from "../repositories/UserRepository";
export async function createUser(data: CreateUserDto) { /* valida, hashea, llama a userRepository.createUser */ }

// controllers/UserController.ts
import * as userService from "../services/UserService";
export async function createUser(req,res,next){ try{ const u=await userService.createUser(req.body); res.status(201).json(u);}catch(e){next(e)} }

// routes/userRoutes.ts
import * as userController from "../controllers/UserController";
router.post("/", userController.createUser);
router.get("/", authMiddleware, allowRoles(Role.ADMIN), userController.findAllUsers);
```

Las capas se comunican por imports directos de funciones, sin inyección por constructor. Los handlers siguen la firma `async (req,res,next) => { try{...}catch(e){next(e)} }`.

## JSDoc

El código fuente incluye documentación JSDoc en DTOs, modelos, repositorios,
servicios, controladores y middlewares. **Cada función exportada** documenta `@param`, `@returns` y `@throws {AppError}` cuando aplica, con el mismo estilo que ya tenía el proyecto, y aparece al consultar los símbolos desde un editor compatible con TypeScript.

Los bloques `@swagger` de `src/routes/` también son comentarios JSDoc y se usan
para generar la especificación OpenAPI que muestra Swagger UI.

## Endpoints principales

### Auth

- POST `/api/auth/login`

### Users

- POST `/api/users`
- GET `/api/users`
- GET `/api/users/:id`
- PUT `/api/users/:id`
- DELETE `/api/users/:id`

### Workspaces

- POST `/api/workspaces`
- GET `/api/workspaces`
- GET `/api/workspaces/:id`
- PUT `/api/workspaces/:id`
- DELETE `/api/workspaces/:id`

### Reservations

- POST `/api/reservations`
- GET `/api/reservations`
- GET `/api/reservations/my-reservations`
- GET `/api/reservations/:id`
- PUT `/api/reservations/:id`
- DELETE `/api/reservations/:id`

## GitFlow usado en esta entrega

```text
main
develop
feature/refactor-functions   # clases → funciones (11 commits separados por capa)
feature/docs                 # JSDoc + README/TUTORIAL
```

Flujo aplicado:

```bash
git checkout -b develop
git checkout -b feature/refactor-functions
# refactor: convert user repository to functions
# refactor: convert user service to functions
# refactor: convert user controller to functions
# (repetido para workspace, reservation)
# refactor: convert auth service to functions
# refactor: convert auth controller to functions
git checkout develop && git merge --no-ff feature/refactor-functions

git checkout -b feature/docs
# docs: improve jsdoc and readme
git checkout develop && git merge --no-ff feature/docs
git checkout main && git merge --no-ff develop
```

`main` queda como versión estable final; `feature/*` se conservan sin borrar para trazabilidad.

GitFlow sugerido (histórico):

```text
main
develop
feature/authentication
feature/users
feature/workspaces
feature/reservations
feature/swagger
```

## Conventional Commits sugeridos

```text
chore: initialize typescript backend project
feat: configure sequelize database connection
feat: create user workspace and reservation models
feat: implement jwt authentication
feat: implement role authorization middleware
feat: add users crud
feat: add workspaces crud
feat: add reservations business rules
feat: add initial data seeder
docs: add swagger api documentation
docs: add project execution instructions
```

## DTOs

Los contratos de entrada están separados en `src/dtos/`:

```text
src/dtos/
├── auth/
│   └── LoginDto.ts
├── user/
│   ├── CreateUserDto.ts
│   └── UpdateUserDto.ts
├── workspace/
│   ├── CreateWorkspaceDto.ts
│   └── UpdateWorkspaceDto.ts
└── reservation/
    ├── CreateReservationDto.ts
    └── UpdateReservationDto.ts
```

Los DTOs tipan los datos que pasan desde el Controller hacia el Service. Son contratos de TypeScript y no sustituyen las validaciones de negocio que realiza el Service.

## Docker

El proyecto incluye:

- `Dockerfile`: construye y ejecuta la API con Node.js 20.
- `docker-compose.yml`: levanta la API y PostgreSQL 15.
- `.dockerignore`: evita copiar archivos innecesarios a la imagen.
- Volumen `postgres_data`: conserva los datos de PostgreSQL entre reinicios.

### Levantar todo con Docker

```bash
docker compose up --build
```

Servicios disponibles:

```text
API:      http://localhost:3000
Swagger:  http://localhost:3000/api/docs
Postgres: localhost:5432
```

Dentro de Docker, la API usa `DB_HOST=db` porque `db` es el nombre del servicio PostgreSQL definido en Docker Compose.

### Ejecutar el seeder con Docker

Con los contenedores levantados:

```bash
docker compose exec api npm run seed:prod
```

Credenciales creadas por el seeder:

```text
ADMIN
admin@demo.com
Admin123*

USER
user@demo.com
User123*
```

### Detener contenedores

```bash
docker compose down
```

Para eliminar también el volumen de PostgreSQL y reiniciar los datos:

```bash
docker compose down -v
```
