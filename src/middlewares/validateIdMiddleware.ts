/**
 * Middleware de validación de parámetro `id`.
 * Evita que lleguen al service valores no numéricos o negativos,
 * devolviendo 400 antes de ejecutar el controlador. Se usa en rutas `/:id`.
 */
import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";

/**
 * Comprueba que el parámetro de ruta `id` sea un entero positivo.
 *
 * @param req Solicitud que contiene el identificador.
 * @param _res Respuesta HTTP no utilizada.
 * @param next Función que continúa la cadena o recibe el error de validación.
 * @returns El resultado de delegar un error o `void` si el identificador es válido.
 */
export function validateIdParam(
  req: Request,
  _res: Response,
  next: NextFunction
) {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id <= 0) {
    return next(new AppError(400, "Invalid id"));
  }

  next();
}
