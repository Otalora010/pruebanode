import { Role } from "../../models/User";

/** Campos permitidos al actualizar un usuario. */
export interface UpdateUserDto {
  /** Nuevo nombre visible. */
  name?: string;
  /** Nuevo correo electrónico único. */
  email?: string;
  /** Nueva contraseña en texto plano que el servicio cifrará. */
  password?: string;
  /** Nuevo rol del usuario. */
  role?: Role;
}
