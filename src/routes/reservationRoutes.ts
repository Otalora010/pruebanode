import { Router } from "express";
import * as reservationController from "../controllers/ReservationController";
import { authMiddleware } from "../middlewares/authMiddleware";
import { allowRoles } from "../middlewares/roleMiddleware";
import { validateIdParam } from "../middlewares/validateIdMiddleware";
import { Role } from "../models/User";

const router = Router();

/**
 * @swagger
 * /api/reservations:
 *   post:
 *     tags: [Reservations]
 *     summary: Crear reserva
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ReservationInput'
 *     responses:
 *       201:
 *         description: Reserva creada
 *       409:
 *         description: Espacio no disponible o fecha ocupada
 *   get:
 *     tags: [Reservations]
 *     summary: Listar todas las reservas
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de reservas
 */
router.post("/", authMiddleware, reservationController.createReservation);
router.get(
  "/",
  authMiddleware,
  allowRoles(Role.ADMIN),
  reservationController.findAllReservations
);

/**
 * @swagger
 * /api/reservations/my-reservations:
 *   get:
 *     tags: [Reservations]
 *     summary: Consultar reservas del usuario autenticado
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Reservas del usuario
 */
router.get(
  "/my-reservations",
  authMiddleware,
  reservationController.findMyReservations
);

/**
 * @swagger
 * /api/reservations/{id}:
 *   get:
 *     tags: [Reservations]
 *     summary: Obtener reserva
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
 *         description: Reserva encontrada
 *   put:
 *     tags: [Reservations]
 *     summary: Actualizar reserva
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
 *         description: Reserva actualizada
 *   delete:
 *     tags: [Reservations]
 *     summary: Eliminar reserva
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
 *         description: Reserva eliminada
 */
router.get(
  "/:id",
  authMiddleware,
  validateIdParam,
  reservationController.findReservationById
);

router.put(
  "/:id",
  authMiddleware,
  validateIdParam,
  reservationController.updateReservation
);

router.delete(
  "/:id",
  authMiddleware,
  validateIdParam,
  reservationController.deleteReservation
);

export default router;
