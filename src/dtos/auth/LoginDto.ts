/** Datos requeridos para autenticar a un usuario. */
export interface LoginDto {
  /** Correo electrónico registrado del usuario. */
  email: string;
  /** Contraseña en texto plano recibida durante el inicio de sesión. */
  password: string;
}
