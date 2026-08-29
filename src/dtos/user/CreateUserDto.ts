import { Role } from "../../models/User";

/** Datos requeridos para registrar un usuario. */
export interface CreateUserDto {
  /** Nombre visible del usuario. */
  name: string;
  /** Correo electrónico único del usuario. */
  email: string;
  /** Contraseña en texto plano que el servicio cifrará antes de persistirla. */
  password: string;
  /** Rol que determina los permisos del usuario. */
  role: Role;
}
