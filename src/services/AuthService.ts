import bcrypt from "bcryptjs";
import jwt, { SignOptions } from "jsonwebtoken";
import { env } from "../config/env";
import { LoginDto } from "../dtos/auth/LoginDto";
import { AppError } from "../errors/AppError";
import * as userRepository from "../repositories/UserRepository";

/**
 * Valida las credenciales y genera un token JWT para el usuario.
 *
 * @param data Credenciales recibidas en la solicitud.
 * @returns El token JWT y los datos públicos del usuario autenticado.
 * @throws {AppError} Si faltan credenciales o estas no son válidas.
 */
export async function login(data: LoginDto) {
  if (!data.email || !data.password) {
    throw new AppError(400, "Email and password are required");
  }

  const user = await userRepository.findUserByEmail(data.email.toLowerCase());

  if (!user) {
    throw new AppError(401, "Invalid credentials");
  }

  const validPassword = await bcrypt.compare(data.password, user.password);

  if (!validPassword) {
    throw new AppError(401, "Invalid credentials");
  }

  const options: SignOptions = {
    expiresIn: env.jwtExpiresIn as SignOptions["expiresIn"]
  };

  const token = jwt.sign(
    {
      id: user.id,
      role: user.role
    },
    env.jwtSecret,
    options
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role
    }
  };
}
