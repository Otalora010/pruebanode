import { NextFunction, Request, Response } from "express";
import { CreateUserDto } from "../dtos/user/CreateUserDto";
import { UpdateUserDto } from "../dtos/user/UpdateUserDto";
import * as userService from "../services/UserService";

/**
 * Crea un usuario y responde con estado 201.
 *
 * @param req Solicitud con los datos del usuario en el cuerpo.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function createUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: CreateUserDto = req.body;
    const user = await userService.createUser(data);
    res.status(201).json(user);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con la lista de usuarios.
 *
 * @param _req Solicitud HTTP no utilizada.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findAllUsers(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const users = await userService.findAllUsers();
    res.status(200).json(users);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con el usuario indicado por el parámetro `id`.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findUserById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const user = await userService.findUserById(Number(req.params.id));
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

/**
 * Actualiza el usuario indicado por el parámetro `id`.
 *
 * @param req Solicitud con el identificador y los campos que cambiarán.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function updateUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: UpdateUserDto = req.body;
    const user = await userService.updateUser(Number(req.params.id), data);
    res.status(200).json(user);
  } catch (error) {
    next(error);
  }
}

/**
 * Elimina el usuario indicado y responde sin contenido.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function deleteUser(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await userService.deleteUser(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
