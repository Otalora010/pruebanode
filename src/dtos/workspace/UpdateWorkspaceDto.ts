/** Campos permitidos al actualizar un espacio de trabajo. */
export interface UpdateWorkspaceDto {
  /** Nuevo nombre del espacio. */
  name?: string;
  /** Nueva ubicación física. */
  location?: string;
  /** Nueva capacidad máxima. */
  capacity?: number;
  /** Nuevo estado de disponibilidad. */
  isAvailable?: boolean;
}
