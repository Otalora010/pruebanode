import { Router } from "express";
import { WorkspaceController } from "../controllers/WorkspaceController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { allowRoles } from "../middlewares/roleMiddleware";
import { validateIdParam } from "../middlewares/validateIdMiddleware";
import { Role } from "../models/User";

const router = Router();
const controller = new WorkspaceController();

/**
 * @swagger
 * /api/workspaces:
 *   get:
 *     tags: [Workspaces]
 *     summary: Listar espacios
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de espacios
 *   post:
 *     tags: [Workspaces]
 *     summary: Crear espacio
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/WorkspaceInput'
 *     responses:
 *       201:
 *         description: Espacio creado
 */
router.get("/", authMiddleware, controller.findAll);
router.post(
  "/",
  authMiddleware,
  allowRoles(Role.ADMIN),
  controller.create
);

/**
 * @swagger
 * /api/workspaces/{id}:
 *   get:
 *     tags: [Workspaces]
 *     summary: Obtener espacio
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Espacio encontrado
 *   put:
 *     tags: [Workspaces]
 *     summary: Actualizar espacio
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Espacio actualizado
 *   delete:
 *     tags: [Workspaces]
 *     summary: Eliminar espacio
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       204:
 *         description: Espacio eliminado
 */
router.get(
  "/:id",
  authMiddleware,
  validateIdParam,
  controller.findById
);

router.put(
  "/:id",
  authMiddleware,
  allowRoles(Role.ADMIN),
  validateIdParam,
  controller.update
);

router.delete(
  "/:id",
  authMiddleware,
  allowRoles(Role.ADMIN),
  validateIdParam,
  controller.delete
);

export default router;
