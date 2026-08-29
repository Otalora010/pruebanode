/** Datos requeridos para crear un espacio de trabajo. */
export interface CreateWorkspaceDto {
  /** Nombre del espacio. */
  name: string;
  /** Ubicación física del espacio. */
  location: string;
  /** Número máximo de personas admitidas. */
  capacity: number;
  /** Indica si el espacio puede reservarse; por defecto es verdadero. */
  isAvailable?: boolean;
}
