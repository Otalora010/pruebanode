import { NextFunction, Request, Response } from "express";
import { CreateWorkspaceDto } from "../dtos/workspace/CreateWorkspaceDto";
import { UpdateWorkspaceDto } from "../dtos/workspace/UpdateWorkspaceDto";
import * as workspaceService from "../services/WorkspaceService";

/**
 * Crea un espacio y responde con estado 201.
 *
 * @param req Solicitud con los datos del espacio en el cuerpo.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function createWorkspace(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: CreateWorkspaceDto = req.body;
    const workspace = await workspaceService.createWorkspace(data);
    res.status(201).json(workspace);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con la lista de espacios.
 *
 * @param _req Solicitud HTTP no utilizada.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findAllWorkspaces(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const workspaces = await workspaceService.findAllWorkspaces();
    res.status(200).json(workspaces);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con el espacio indicado por el parámetro `id`.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findWorkspaceById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const workspace = await workspaceService.findWorkspaceById(
      Number(req.params.id)
    );
    res.status(200).json(workspace);
  } catch (error) {
    next(error);
  }
}

/**
 * Actualiza el espacio indicado por el parámetro `id`.
 *
 * @param req Solicitud con el identificador y los campos que cambiarán.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function updateWorkspace(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: UpdateWorkspaceDto = req.body;
    const workspace = await workspaceService.updateWorkspace(
      Number(req.params.id),
      data
    );
    res.status(200).json(workspace);
  } catch (error) {
    next(error);
  }
}

/**
 * Elimina el espacio indicado y responde sin contenido.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function deleteWorkspace(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await workspaceService.deleteWorkspace(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
