import { Role } from "../models/User";

declare global {
  namespace Express {
    /** Extiende la solicitud de Express con la identidad extraída del JWT. */
    interface Request {
      /** Usuario autenticado; no existe en rutas públicas. */
      user?: {
        /** Identificador del usuario autenticado. */
        id: number;
        /** Rol usado para autorizar el acceso a recursos protegidos. */
        role: Role;
      };
    }
  }
}

export {};
