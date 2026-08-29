import { User } from "../models";

/** Encapsula el acceso a datos de los usuarios. */
export class UserRepository {
  /**
   * Persiste un usuario.
   *
   * @param data Atributos del nuevo usuario, incluida la contraseña cifrada.
   * @returns El usuario creado.
   */
  create(data: { name: string; email: string; password: string; role: User["role"] }) {
    return User.create(data);
  }

  /** @returns Todos los usuarios sin el atributo de contraseña. */
  findAll() {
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
  findById(id: number) {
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
  findByIdWithPassword(id: number) {
    return User.findByPk(id);
  }

  /**
   * Busca un usuario por su correo electrónico normalizado.
   *
   * @param email Correo electrónico en minúsculas.
   * @returns El usuario encontrado o `null`.
   */
  findByEmail(email: string) {
    return User.findOne({ where: { email } });
  }

  /**
   * Actualiza una entidad de usuario.
   *
   * @param user Entidad que se actualizará.
   * @param data Campos que se persistirán.
   * @returns El usuario actualizado.
   */
  async update(user: User, data: Partial<Pick<User, "name" | "email" | "password" | "role">>) {
    return user.update(data);
  }

  /**
   * Elimina una entidad de usuario.
   *
   * @param user Entidad que se eliminará.
   * @returns Una promesa que finaliza al completar la eliminación.
   */
  async delete(user: User) {
    await user.destroy();
  }
}
