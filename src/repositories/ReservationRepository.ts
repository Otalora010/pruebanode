import { Reservation, User, Workspace } from "../models";

/**
 * Persiste una reserva.
 *
 * @param data Usuario, espacio y fecha de la nueva reserva.
 * @returns La reserva creada.
 */
export function createReservation(data: {
  userId: number;
  workspaceId: number;
  reservationDate: string;
}) {
  return Reservation.create(data);
}

/**
 * @returns Todas las reservas con sus usuarios y espacios asociados.
 */
export function findAllReservations() {
  return Reservation.findAll({
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email", "role"]
      },
      {
        model: Workspace,
        as: "workspace"
      }
    ]
  });
}

/**
 * Busca las reservas pertenecientes a un usuario.
 *
 * @param userId Identificador del usuario.
 * @returns Las reservas encontradas con sus espacios asociados.
 */
export function findReservationsByUserId(userId: number) {
  return Reservation.findAll({
    where: { userId },
    include: [{ model: Workspace, as: "workspace" }]
  });
}

/**
 * Busca una reserva con sus asociaciones públicas.
 *
 * @param id Identificador de la reserva.
 * @returns La reserva encontrada o `null`.
 */
export function findReservationById(id: number) {
  return Reservation.findByPk(id, {
    include: [
      {
        model: User,
        as: "user",
        attributes: ["id", "name", "email", "role"]
      },
      {
        model: Workspace,
        as: "workspace"
      }
    ]
  });
}

/**
 * Busca una reserva sin cargar asociaciones.
 *
 * @param id Identificador de la reserva.
 * @returns La entidad encontrada o `null`.
 */
export function findRawReservationById(id: number) {
  return Reservation.findByPk(id);
}

/**
 * Busca una reserva que ocupe un espacio en una fecha concreta.
 *
 * @param workspaceId Identificador del espacio.
 * @param reservationDate Fecha de reserva en formato ISO `YYYY-MM-DD`.
 * @returns La reserva encontrada o `null`.
 */
export function findReservationByWorkspaceAndDate(
  workspaceId: number,
  reservationDate: string
) {
  return Reservation.findOne({
    where: { workspaceId, reservationDate }
  });
}

/**
 * Actualiza una entidad de reserva.
 *
 * @param reservation Entidad que se actualizará.
 * @param data Espacio, fecha o ambos campos nuevos.
 * @returns La reserva actualizada.
 */
export async function updateReservation(
  reservation: Reservation,
  data: Partial<Pick<Reservation, "workspaceId" | "reservationDate">>
) {
  return reservation.update(data);
}

/**
 * Elimina una entidad de reserva.
 *
 * @param reservation Entidad que se eliminará.
 * @returns Una promesa que finaliza al completar la eliminación.
 */
export async function deleteReservation(reservation: Reservation) {
  await reservation.destroy();
}
