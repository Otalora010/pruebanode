/**
 * Middleware de autenticación.
 * Se ejecuta antes de los controladores protegidos para validar el JWT Bearer
 * y poblar `req.user` con la identidad del usuario. Sin token válido la
 * petición se rechaza con 401 y no llega al controlador.
 */
import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";
import { env } from "../config/env";
import { AppError } from "../errors/AppError";
import { Role } from "../models/User";

type TokenPayload = {
  id: number;
  role: Role;
};

/**
 * Verifica el token Bearer y adjunta la identidad autenticada a la solicitud.
 *
 * @param req Solicitud que debe incluir el encabezado `Authorization`.
 * @param _res Respuesta HTTP no utilizada.
 * @param next Función que continúa la cadena o recibe un error de autenticación.
 * @returns El resultado de delegar un error o `void` cuando el token es válido.
 */
export function authMiddleware(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const authorization = req.headers.authorization;

  if (!authorization) {
    return next(new AppError(401, "Token is required"));
  }

  const [type, token] = authorization.split(" ");

  if (type !== "Bearer" || !token) {
    return next(new AppError(401, "Invalid authorization format"));
  }

  try {
    const payload = jwt.verify(token, env.jwtSecret) as TokenPayload;

    req.user = {
      id: payload.id,
      role: payload.role
    };

    next();
  } catch {
    next(new AppError(401, "Invalid token"));
  }
}
