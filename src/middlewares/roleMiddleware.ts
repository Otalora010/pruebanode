import { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError";
import { Role } from "../models/User";

/**
 * Crea un middleware que restringe el acceso a los roles indicados.
 *
 * @param roles Roles autorizados para acceder a la ruta.
 * @returns Middleware de autorización compatible con Express.
 */
export function allowRoles(...roles: Role[]) {
  return (req: Request, _res: Response, next: NextFunction) => {
    if (!req.user) {
      return next(new AppError(401, "Authentication required"));
    }

    if (!roles.includes(req.user.role)) {
      return next(new AppError(403, "You do not have permission"));
    }

    next();
  };
}
