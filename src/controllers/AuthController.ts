import { NextFunction, Request, Response } from "express";
import { LoginDto } from "../dtos/auth/LoginDto";
import { AuthService } from "../services/AuthService";

/** Traduce las solicitudes HTTP de autenticación a casos de uso. */
export class AuthController {
  constructor(private readonly authService = new AuthService()) {}

  /**
   * Autentica al usuario y responde con su token JWT.
   *
   * @param req Solicitud con las credenciales en el cuerpo.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   * @returns Una promesa que finaliza al enviar la respuesta o delegar el error.
   */
  login = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: LoginDto = req.body;
      const result = await this.authService.login(data);
      res.status(200).json(result);
    } catch (error) {
      next(error);
    }
  };
}
