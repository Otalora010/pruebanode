# Tutoría guiada del proyecto

## 1. Flujo de una petición

```text
Cliente
  ↓
Route
  ↓
Middleware
  ↓
Controller
  ↓
Service
  ↓
Repository
  ↓
Sequelize
  ↓
PostgreSQL
```

### Route
Define método HTTP y URL. No debe contener lógica de negocio. Importa funciones del controller directamente, sin instanciar clases:
```ts
import * as userController from "../controllers/UserController";
router.post("/", userController.createUser);
router.get("/", authMiddleware, allowRoles(Role.ADMIN), userController.findAllUsers);
```

### Middleware
Resuelve tareas transversales antes del controlador: autenticación, autorización y validación de parámetros. Ver `src/middlewares/`:
- `authMiddleware` valida Bearer JWT y puebla `req.user`.
- `allowRoles(...roles)` filtra por rol.
- `validateIdParam` valida `/:id` entero positivo.
- `errorMiddleware` traduce `AppError` a HTTP al final de la cadena.

### Controller
Traduce HTTP hacia la aplicación. Cada handler es `async (req,res,next) => { try{...}catch(e){next(e)} }` e importa funciones del service:
```ts
import * as userService from "../services/UserService";
export async function createUser(req,res,next){ const u=await userService.createUser(req.body); res.status(201).json(u); }
```

### Service
Contiene reglas de negocio. Decide si una operación es válida. Importa funciones del repository directamente:
```ts
import * as userRepository from "../repositories/UserRepository";
export async function createUser(data){ /* valida, hashea, llama userRepository.createUser */ }
```

### Repository
Concentra el acceso a datos mediante funciones exportadas (`createUser`, `findAllUsers`, `findUserById`, etc.). El servicio no necesita conocer detalles de consultas Sequelize.

### Model
Representa la tabla y sus restricciones mediante Sequelize. **Los modelos sí se mantienen como clases** (`class User extends Model`) por ser el patrón tipado de Sequelize.

---

## 2. Autenticación

`POST /api/auth/login`

1. Comprueba email y password.
2. Busca al usuario por email.
3. Compara password con el hash guardado.
4. Si es válido crea JWT.
5. El JWT contiene `id` y `role`.

El `id` identifica al usuario y el `role` permite autorización.

---

## 3. Autorización

`authMiddleware` valida el JWT.

`allowRoles()` decide qué roles pueden continuar.

Ejemplo (patrón actual con funciones, sin instanciar clases):

```ts
import * as workspaceController from "../controllers/WorkspaceController";

router.post(
  "/",
  authMiddleware,
  allowRoles(Role.ADMIN),
  workspaceController.createWorkspace
);
```

No se coloca la comprobación del rol dentro del controlador porque es una responsabilidad transversal reutilizable.

---

## 4. Usuarios

La contraseña nunca se retorna al cliente.

Al crear o cambiar una contraseña se almacena un hash y no el texto original.

El email es único.

---

## 5. Espacios

La regla principal es:

```text
capacity > 0
```

Además, `isAvailable` permite bloquear un espacio sin eliminarlo.

---

## 6. Reservas

La identidad del propietario sale del JWT:

```ts
req.user.id
```

No del body.

Esto evita que un usuario cree una reserva indicando arbitrariamente el ID de otra persona.

Para crear una reserva:

1. Existe el usuario.
2. Existe el espacio.
3. El espacio está disponible.
4. No existe otra reserva del mismo espacio para esa fecha.

La base de datos también tiene un índice único:

```text
workspaceId + reservationDate
```

Esto protege la misma regla incluso si dos solicitudes llegan casi al mismo tiempo.

---

## 7. Errores

`AppError` representa errores esperados del negocio.

Ejemplos:

- 400: entrada inválida.
- 401: falta autenticación o token inválido.
- 403: autenticado, pero sin permiso.
- 404: recurso inexistente.
- 409: conflicto como email o reserva duplicada.
- 500: error inesperado.

`errorMiddleware` centraliza las respuestas para evitar repetir `res.status(...)` en todo el proyecto.

---

## 8. Seeder

El seeder carga datos iniciales reproducibles.

Sirve para que el evaluador pueda arrancar la aplicación y probarla sin crear manualmente todos los datos.

---

## 9. Swagger

Swagger documenta:

- rutas;
- métodos HTTP;
- body;
- parámetros;
- autenticación Bearer;
- respuestas principales.

La documentación se monta en `/api/docs`.

---

## 10. GitFlow

Flujo aplicado en esta entrega (clases → funciones + docs):

```bash
git checkout -b develop
git checkout -b feature/refactor-functions
# refactor: convert user repository to functions
# refactor: convert user service to functions
# refactor: convert user controller to functions
# refactor: convert workspace repository to functions
# refactor: convert workspace service to functions
# refactor: convert workspace controller to functions
# refactor: convert reservation repository to functions
# refactor: convert reservation service to functions
# refactor: convert reservation controller to functions
# refactor: convert auth service to functions
# refactor: convert auth controller to functions
git checkout develop && git merge --no-ff feature/refactor-functions

git checkout -b feature/docs
# docs: improve jsdoc and readme
git checkout develop && git merge --no-ff feature/docs
git checkout main && git merge --no-ff develop
```

Las ramas `feature/*` se conservan sin borrar para trazabilidad.

Flujo recomendado (histórico) por funcionalidad:

```bash
git init
git branch -M main
git checkout -b develop

git checkout -b feature/authentication
# cambios
git add .
git commit -m "feat: implement jwt authentication"
git checkout develop
git merge feature/authentication
```

Se repite por cada funcionalidad. `main` representa versión estable y `develop` integra antes de llegar a `main`.

---

## 11. Conventional Commits

Ejemplos:

```text
feat: add workspace crud
fix: prevent duplicate workspace reservations
docs: add swagger documentation
refactor: move business rules to services
chore: configure typescript project
```

El prefijo comunica la intención del cambio.

---

## 12. Orden recomendado para desarrollar el simulacro desde cero

1. Inicializar Node.js y TypeScript.
2. Configurar Express.
3. Configurar variables de entorno.
4. Conectar PostgreSQL con Sequelize.
5. Crear modelos.
6. Crear relaciones.
7. Crear repositorios.
8. Crear servicios y reglas de negocio.
9. Crear controladores.
10. Crear rutas.
11. Crear autenticación JWT.
12. Crear autorización por roles.
13. Crear manejo centralizado de errores.
14. Crear seeder.
15. Documentar Swagger.
16. Completar README.
17. Revisar ramas y commits.

## DTOs en el flujo por capas

Los DTOs se ubican como contratos entre Controller y Service:

```text
Request
  ↓
Route
  ↓
Middleware
  ↓
Controller
  ↓ usa un DTO para tipar los datos
Service
  ↓
Repository
  ↓
Sequelize
  ↓
PostgreSQL
```

Ejemplo para crear un espacio (patrón funciones, sin `new`):

```text
req.body
  ↓
CreateWorkspaceDto
  ↓
createWorkspace(data)  // función de services/WorkspaceService.ts
  ↓
createWorkspace(data)  // función de repositories/WorkspaceRepository.ts
```

Las rutas importan funciones del controller directamente:

```ts
import * as workspaceController from "../controllers/WorkspaceController";
router.post("/", authMiddleware, allowRoles(Role.ADMIN), workspaceController.createWorkspace);
```

El DTO describe los campos permitidos por la operación. La validación real continúa en el Service.

## Docker en el proyecto

Docker permite ejecutar la API y PostgreSQL en contenedores reproducibles.

```text
Docker Compose
├── api
│   └── Node.js + aplicación compilada
└── db
    └── PostgreSQL 15
```

Desde tu computadora accedes a la API por `localhost:3000`. Sin embargo, desde el contenedor `api`, PostgreSQL no está en `localhost`; está disponible mediante el nombre de servicio `db`.

```text
Tu PC
  ↓ localhost:3000
API container
  ↓ db:5432
PostgreSQL container
```

Comando principal:

```bash
docker compose up --build
```
