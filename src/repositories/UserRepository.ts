import { User } from "../models";

/**
 * Persiste un usuario.
 *
 * @param data Atributos del nuevo usuario, incluida la contraseña cifrada.
 * @returns El usuario creado.
 */
export function createUser(data: {
  name: string;
  email: string;
  password: string;
  role: User["role"];
}) {
  return User.create(data);
}

/**
 * @returns Todos los usuarios sin el atributo de contraseña.
 */
export function findAllUsers() {
  return User.findAll({
    attributes: { exclude: ["password"] }
  });
}

/**
 * Busca un usuario sin exponer su contraseña.
 *
 * @param id Identificador del usuario.
 * @returns El usuario encontrado o `null`.
 */
export function findUserById(id: number) {
  return User.findByPk(id, {
    attributes: { exclude: ["password"] }
  });
}

/**
 * Busca un usuario e incluye su contraseña cifrada para operaciones internas.
 *
 * @param id Identificador del usuario.
 * @returns El usuario encontrado o `null`.
 */
export function findUserByIdWithPassword(id: number) {
  return User.findByPk(id);
}

/**
 * Busca un usuario por su correo electrónico normalizado.
 *
 * @param email Correo electrónico en minúsculas.
 * @returns El usuario encontrado o `null`.
 */
export function findUserByEmail(email: string) {
  return User.findOne({ where: { email } });
}

/**
 * Actualiza una entidad de usuario.
 *
 * @param user Entidad que se actualizará.
 * @param data Campos que se persistirán.
 * @returns El usuario actualizado.
 */
export async function updateUser(
  user: User,
  data: Partial<Pick<User, "name" | "email" | "password" | "role">>
) {
  return user.update(data);
}

/**
 * Elimina una entidad de usuario.
 *
 * @param user Entidad que se eliminará.
 * @returns Una promesa que finaliza al completar la eliminación.
 */
export async function deleteUser(user: User) {
  await user.destroy();
}
