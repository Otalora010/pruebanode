import { Workspace } from "../models";

/** Encapsula el acceso a datos de los espacios de trabajo. */
export class WorkspaceRepository {
  /**
   * Persiste un espacio de trabajo.
   *
   * @param data Atributos del nuevo espacio.
   * @returns El espacio creado.
   */
  create(data: {
    name: string;
    location: string;
    capacity: number;
    isAvailable?: boolean;
  }) {
    return Workspace.create(data);
  }

  /** @returns Todos los espacios de trabajo. */
  findAll() {
    return Workspace.findAll();
  }

  /**
   * Busca un espacio por su clave primaria.
   *
   * @param id Identificador del espacio.
   * @returns El espacio encontrado o `null`.
   */
  findById(id: number) {
    return Workspace.findByPk(id);
  }

  /**
   * Actualiza una entidad de espacio de trabajo.
   *
   * @param workspace Entidad que se actualizará.
   * @param data Campos que se persistirán.
   * @returns El espacio actualizado.
   */
  async update(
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
  async delete(workspace: Workspace) {
    await workspace.destroy();
  }
}
