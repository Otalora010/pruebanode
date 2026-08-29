/** Campos permitidos al reprogramar una reserva. */
export interface UpdateReservationDto {
  /** Identificador del nuevo espacio de trabajo. */
  workspaceId?: number;
  /** Nueva fecha de reserva en formato ISO `YYYY-MM-DD`. */
  reservationDate?: string;
}
