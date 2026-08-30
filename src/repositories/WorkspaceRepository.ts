import { Workspace } from "../models";

/**
 * Persiste un espacio de trabajo.
 *
 * @param data Atributos del nuevo espacio.
 * @returns El espacio creado.
 */
export function createWorkspace(data: {
  name: string;
  location: string;
  capacity: number;
  isAvailable?: boolean;
}) {
  return Workspace.create(data);
}

/**
 * @returns Todos los espacios de trabajo.
 */
export function findAllWorkspaces() {
  return Workspace.findAll();
}

/**
 * Busca un espacio por su clave primaria.
 *
 * @param id Identificador del espacio.
 * @returns El espacio encontrado o `null`.
 */
export function findWorkspaceById(id: number) {
  return Workspace.findByPk(id);
}

/**
 * Actualiza una entidad de espacio de trabajo.
 *
 * @param workspace Entidad que se actualizará.
 * @param data Campos que se persistirán.
 * @returns El espacio actualizado.
 */
export async function updateWorkspace(
  workspace: Workspace,
  data: Partial<Pick<Workspace, "name" | "location" | "capacity" | "isAvailable">>
) {
  return workspace.update(data);
}

/**
 * Elimina una entidad de espacio de trabajo.
 *
 * @param workspace Entidad que se eliminará.
 * @returns Una promesa que finaliza al completar la eliminación.
 */
export async function deleteWorkspace(workspace: Workspace) {
  await workspace.destroy();
}
