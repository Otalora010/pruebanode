import bcrypt from "bcryptjs";
import { CreateUserDto } from "../dtos/user/CreateUserDto";
import { UpdateUserDto } from "../dtos/user/UpdateUserDto";
import { AppError } from "../errors/AppError";
import { Role } from "../models/User";
import { UserRepository } from "../repositories/UserRepository";

/** Aplica las reglas de negocio de usuarios y protege sus credenciales. */
export class UserService {
  constructor(private readonly userRepository = new UserRepository()) {}

  /**
   * Registra un usuario con correo normalizado y contraseña cifrada.
   *
   * @param data Datos del nuevo usuario.
   * @returns El usuario creado sin su contraseña.
   * @throws {AppError} Si los datos son inválidos o el correo ya existe.
   */
  async create(data: CreateUserDto) {
    this.validateCreate(data);

    const normalizedEmail = data.email.toLowerCase();
    const existing = await this.userRepository.findByEmail(normalizedEmail);

    if (existing) {
      throw new AppError(409, "Email already registered");
    }

    const hashedPassword = await bcrypt.hash(data.password, 10);

    const user = await this.userRepository.create({
      ...data,
      email: normalizedEmail,
      password: hashedPassword
    });

    return this.toPublicUser(user);
  }

  /**
   * Obtiene todos los usuarios sin exponer sus contraseñas.
   *
   * @returns Lista de usuarios registrados.
   */
  findAll() {
    return this.userRepository.findAll();
  }

  /**
   * Busca un usuario por su identificador.
   *
   * @param id Identificador del usuario.
   * @returns El usuario encontrado sin su contraseña.
   * @throws {AppError} Si el usuario no existe.
   */
  async findById(id: number) {
    const user = await this.userRepository.findById(id);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    return user;
  }

  /**
   * Actualiza los campos enviados de un usuario.
   *
   * Normaliza el correo y cifra la contraseña cuando estos campos cambian.
   *
   * @param id Identificador del usuario.
   * @param data Campos que se desean actualizar.
   * @returns El usuario actualizado sin su contraseña.
   * @throws {AppError} Si el usuario no existe, un campo es inválido o el correo está ocupado.
   */
  async update(id: number, data: UpdateUserDto) {
    const user = await this.userRepository.findByIdWithPassword(id);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    if (data.role !== undefined && !Object.values(Role).includes(data.role)) {
      throw new AppError(400, "Invalid role");
    }

    if (data.email !== undefined) {
      if (!data.email.trim()) {
        throw new AppError(400, "Email cannot be empty");
      }

      const normalizedEmail = data.email.toLowerCase();
      const existing = await this.userRepository.findByEmail(normalizedEmail);

      if (existing && existing.id !== id) {
        throw new AppError(409, "Email already registered");
      }

      data.email = normalizedEmail;
    }

    if (data.password !== undefined) {
      if (!data.password.trim()) {
        throw new AppError(400, "Password cannot be empty");
      }
      data.password = await bcrypt.hash(data.password, 10);
    }

    if (data.name !== undefined && !data.name.trim()) {
      throw new AppError(400, "Name cannot be empty");
    }

    const updated = await this.userRepository.update(user, data);
    return this.toPublicUser(updated);
  }

  /**
   * Elimina un usuario existente.
   *
   * @param id Identificador del usuario.
   * @returns Una promesa que finaliza cuando se elimina el usuario.
   * @throws {AppError} Si el usuario no existe.
   */
  async delete(id: number) {
    const user = await this.userRepository.findByIdWithPassword(id);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    await this.userRepository.delete(user);
  }

  /**
   * Valida los campos obligatorios y el rol al crear un usuario.
   *
   * @param data Datos que se validarán.
   * @throws {AppError} Si falta un campo o el rol no es válido.
   */
  private validateCreate(data: CreateUserDto) {
    if (!data.name || !data.email || !data.password || !data.role) {
      throw new AppError(400, "Name, email, password and role are required");
    }

    if (!Object.values(Role).includes(data.role)) {
      throw new AppError(400, "Invalid role");
    }
  }

  /**
   * Proyecta una entidad de usuario a su representación pública.
   *
   * @param user Usuario cuya contraseña debe omitirse.
   * @returns Datos del usuario aptos para enviarse al cliente.
   */
  private toPublicUser(user: {
    id: number;
    name: string;
    email: string;
    role: Role;
    createdAt: Date;
    updatedAt: Date;
  }) {
    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt
    };
  }
}
