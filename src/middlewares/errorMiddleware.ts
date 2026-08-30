/**
 * Middleware centralizado de errores.
 * Captura cualquier error propagado con `next(error)` en controllers/services,
 * traduce `AppError` y `UniqueConstraintError` a respuestas HTTP y evita
 * repetir `res.status(...).json(...)` en cada capa. Debe registrarse al final
 * de la cadena de middlewares en `server.ts`.
 */
import { NextFunction, Request, Response } from "express";
import { UniqueConstraintError } from "sequelize";
import { AppError } from "../errors/AppError";

/**
 * Convierte errores de la aplicación y de persistencia en respuestas HTTP.
 *
 * @param error Error capturado por Express.
 * @param _req Solicitud HTTP no utilizada.
 * @param res Respuesta HTTP.
 * @param _next Siguiente función de Express, requerida por la firma de middleware de error.
 * @returns La respuesta HTTP enviada al cliente.
 */
export function errorMiddleware(
  error: unknown,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  if (error instanceof AppError) {
    return res.status(error.statusCode).json({
      error: error.message
    });
  }

  if (error instanceof UniqueConstraintError) {
    return res.status(409).json({
      error: "A unique value already exists"
    });
  }

  console.error(error);

  return res.status(500).json({
    error: "Internal server error"
  });
}
