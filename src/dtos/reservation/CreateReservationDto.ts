/** Datos requeridos para reservar un espacio de trabajo. */
export interface CreateReservationDto {
  /** Identificador del espacio que se desea reservar. */
  workspaceId: number;
  /** Fecha de la reserva en formato ISO `YYYY-MM-DD`. */
  reservationDate: string;
}
