import { CreateWorkspaceDto } from "../dtos/workspace/CreateWorkspaceDto";
import { UpdateWorkspaceDto } from "../dtos/workspace/UpdateWorkspaceDto";
import { AppError } from "../errors/AppError";
import { WorkspaceRepository } from "../repositories/WorkspaceRepository";

/** Aplica las reglas de negocio de los espacios de trabajo. */
export class WorkspaceService {
  constructor(
    private readonly workspaceRepository = new WorkspaceRepository()
  ) {}

  /**
   * Valida y crea un espacio de trabajo.
   *
   * @param data Datos del nuevo espacio.
   * @returns El espacio creado.
   * @throws {AppError} Si los datos no son válidos.
   */
  create(data: CreateWorkspaceDto) {
    this.validateCreate(data);
    return this.workspaceRepository.create(data);
  }

  /** @returns Todos los espacios de trabajo registrados. */
  findAll() {
    return this.workspaceRepository.findAll();
  }

  /**
   * Obtiene un espacio por su identificador.
   *
   * @param id Identificador del espacio.
   * @returns El espacio encontrado.
   * @throws {AppError} Si el espacio no existe.
   */
  async findById(id: number) {
    const workspace = await this.workspaceRepository.findById(id);

    if (!workspace) {
      throw new AppError(404, "Workspace not found");
    }

    return workspace;
  }

  /**
   * Actualiza los campos enviados de un espacio.
   *
   * @param id Identificador del espacio.
   * @param data Campos que se desean actualizar.
   * @returns El espacio actualizado.
   * @throws {AppError} Si el espacio no existe o los datos son inválidos.
   */
  async update(id: number, data: UpdateWorkspaceDto) {
    const workspace = await this.workspaceRepository.findById(id);

    if (!workspace) {
      throw new AppError(404, "Workspace not found");
    }

    this.validateUpdate(data);
    return this.workspaceRepository.update(workspace, data);
  }

  /**
   * Elimina un espacio de trabajo.
   *
   * @param id Identificador del espacio.
   * @returns Una promesa que finaliza cuando se elimina el espacio.
   * @throws {AppError} Si el espacio no existe.
   */
  async delete(id: number) {
    const workspace = await this.workspaceRepository.findById(id);

    if (!workspace) {
      throw new AppError(404, "Workspace not found");
    }

    await this.workspaceRepository.delete(workspace);
  }

  /**
   * Comprueba los campos obligatorios de un nuevo espacio.
   *
   * @param data Datos que se validarán.
   * @throws {AppError} Si falta un campo o alguno no es válido.
   */
  private validateCreate(data: CreateWorkspaceDto) {
    if (!data.name || !data.location || data.capacity === undefined) {
      throw new AppError(400, "Name, location and capacity are required");
    }

    this.validateUpdate(data);
  }

  /**
   * Valida únicamente los campos de espacio que fueron enviados.
   *
   * @param data Campos que se validarán.
   * @throws {AppError} Si un texto está vacío o la capacidad no es positiva.
   */
  private validateUpdate(data: UpdateWorkspaceDto) {
    if (data.name !== undefined && !data.name.trim()) {
      throw new AppError(400, "Name cannot be empty");
    }

    if (data.location !== undefined && !data.location.trim()) {
      throw new AppError(400, "Location cannot be empty");
    }

    if (data.capacity !== undefined && data.capacity <= 0) {
      throw new AppError(400, "Capacity must be greater than zero");
    }
  }
}
