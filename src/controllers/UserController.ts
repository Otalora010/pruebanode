import { NextFunction, Request, Response } from "express";
import { CreateUserDto } from "../dtos/user/CreateUserDto";
import { UpdateUserDto } from "../dtos/user/UpdateUserDto";
import { UserService } from "../services/UserService";

/** Gestiona las solicitudes HTTP relacionadas con usuarios. */
export class UserController {
  constructor(private readonly userService = new UserService()) {}

  /**
   * Crea un usuario y responde con estado 201.
   *
   * @param req Solicitud con los datos del usuario en el cuerpo.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   */
  create = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: CreateUserDto = req.body;
      const user = await this.userService.create(data);
      res.status(201).json(user);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Responde con la lista de usuarios.
   *
   * @param _req Solicitud HTTP no utilizada.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   */
  findAll = async (_req: Request, res: Response, next: NextFunction) => {
    try {
      const users = await this.userService.findAll();
      res.status(200).json(users);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Responde con el usuario indicado por el parámetro `id`.
   *
   * @param req Solicitud que contiene el identificador en la ruta.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   */
  findById = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const user = await this.userService.findById(Number(req.params.id));
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Actualiza el usuario indicado por el parámetro `id`.
   *
   * @param req Solicitud con el identificador y los campos que cambiarán.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   */
  update = async (req: Request, res: Response, next: NextFunction) => {
    try {
      const data: UpdateUserDto = req.body;
      const user = await this.userService.update(Number(req.params.id), data);
      res.status(200).json(user);
    } catch (error) {
      next(error);
    }
  };

  /**
   * Elimina el usuario indicado y responde sin contenido.
   *
   * @param req Solicitud que contiene el identificador en la ruta.
   * @param res Respuesta HTTP.
   * @param next Función que recibe los errores de la operación.
   */
  delete = async (req: Request, res: Response, next: NextFunction) => {
    try {
      await this.userService.delete(Number(req.params.id));
      res.status(204).send();
    } catch (error) {
      next(error);
    }
  };
}
