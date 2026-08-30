import { Router } from "express";
import * as workspaceController from "../controllers/WorkspaceController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { allowRoles } from "../middlewares/roleMiddleware";
import { validateIdParam } from "../middlewares/validateIdMiddleware";
import { Role } from "../models/User";

const router = Router();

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
router.get("/", authMiddleware, workspaceController.findAllWorkspaces);
router.post(
  "/",
  authMiddleware,
  allowRoles(Role.ADMIN),
  workspaceController.createWorkspace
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
  workspaceController.findWorkspaceById
);

router.put(
  "/:id",
  authMiddleware,
  allowRoles(Role.ADMIN),
  validateIdParam,
  workspaceController.updateWorkspace
);

router.delete(
  "/:id",
  authMiddleware,
  allowRoles(Role.ADMIN),
  validateIdParam,
  workspaceController.deleteWorkspace
);

export default router;
