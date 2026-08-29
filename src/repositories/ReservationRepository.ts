import { Reservation, User, Workspace } from "../models";

/** Encapsula las consultas y mutaciones de reservas. */
export class ReservationRepository {
  /**
   * Persiste una reserva.
   *
   * @param data Usuario, espacio y fecha de la nueva reserva.
   * @returns La reserva creada.
   */
  create(data: {
    userId: number;
    workspaceId: number;
    reservationDate: string;
  }) {
    return Reservation.create(data);
  }

  /** @returns Todas las reservas con sus usuarios y espacios asociados. */
  findAll() {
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
  findByUserId(userId: number) {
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
  findById(id: number) {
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
  findRawById(id: number) {
    return Reservation.findByPk(id);
  }

  /**
   * Busca una reserva que ocupe un espacio en una fecha concreta.
   *
   * @param workspaceId Identificador del espacio.
   * @param reservationDate Fecha de reserva en formato ISO `YYYY-MM-DD`.
   * @returns La reserva encontrada o `null`.
   */
  findByWorkspaceAndDate(workspaceId: number, reservationDate: string) {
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
  async update(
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
  async delete(reservation: Reservation) {
    await reservation.destroy();
  }
}
