import { CreateReservationDto } from "../dtos/reservation/CreateReservationDto";
import { UpdateReservationDto } from "../dtos/reservation/UpdateReservationDto";
import { AppError } from "../errors/AppError";
import { ReservationRepository } from "../repositories/ReservationRepository";
import { UserRepository } from "../repositories/UserRepository";
import { WorkspaceRepository } from "../repositories/WorkspaceRepository";

/** Aplica las reglas de negocio y disponibilidad de las reservas. */
export class ReservationService {
  constructor(
    private readonly reservationRepository = new ReservationRepository(),
    private readonly userRepository = new UserRepository(),
    private readonly workspaceRepository = new WorkspaceRepository()
  ) {}

  /**
   * Crea una reserva para el usuario autenticado.
   *
   * @param userId Identificador del usuario que realiza la reserva.
   * @param data Espacio y fecha solicitados.
   * @returns La reserva creada.
   * @throws {AppError} Si los datos, el usuario, el espacio o su disponibilidad no son válidos.
   */
  async create(userId: number, data: CreateReservationDto) {
    this.validateInput(data);

    const user = await this.userRepository.findByIdWithPassword(userId);

    if (!user) {
      throw new AppError(404, "User not found");
    }

    await this.validateWorkspaceAndAvailability(
      data.workspaceId,
      data.reservationDate
    );

    return this.reservationRepository.create({
      userId,
      workspaceId: data.workspaceId,
      reservationDate: data.reservationDate
    });
  }

  /** @returns Todas las reservas con sus usuarios y espacios asociados. */
  findAll() {
    return this.reservationRepository.findAll();
  }

  /**
   * Obtiene las reservas de un usuario.
   *
   * @param userId Identificador del usuario.
   * @returns Las reservas del usuario con sus espacios asociados.
   */
  findMine(userId: number) {
    return this.reservationRepository.findByUserId(userId);
  }

  /**
   * Obtiene una reserva por su identificador.
   *
   * @param id Identificador de la reserva.
   * @returns La reserva con su usuario y espacio asociados.
   * @throws {AppError} Si la reserva no existe.
   */
  async findById(id: number) {
    const reservation = await this.reservationRepository.findById(id);

    if (!reservation) {
      throw new AppError(404, "Reservation not found");
    }

    return reservation;
  }

  /**
   * Cambia el espacio, la fecha o ambos datos de una reserva.
   *
   * @param id Identificador de la reserva.
   * @param data Campos que se desean actualizar.
   * @returns La reserva actualizada.
   * @throws {AppError} Si la reserva o el espacio no existen, o si el espacio no está disponible.
   */
  async update(id: number, data: UpdateReservationDto) {
    const reservation = await this.reservationRepository.findRawById(id);

    if (!reservation) {
      throw new AppError(404, "Reservation not found");
    }

    const workspaceId = data.workspaceId ?? reservation.workspaceId;
    const reservationDate = data.reservationDate ?? reservation.reservationDate;

    this.validateInput({ workspaceId, reservationDate });

    const workspace = await this.workspaceRepository.findById(workspaceId);

    if (!workspace) {
      throw new AppError(404, "Workspace not found");
    }

    if (!workspace.isAvailable) {
      throw new AppError(409, "Workspace is not available");
    }

    const duplicate = await this.reservationRepository.findByWorkspaceAndDate(
      workspaceId,
      reservationDate
    );

    if (duplicate && duplicate.id !== reservation.id) {
      throw new AppError(
        409,
        "Workspace already has a reservation for this date"
      );
    }

    return this.reservationRepository.update(reservation, data);
  }

  /**
   * Elimina una reserva existente.
   *
   * @param id Identificador de la reserva.
   * @returns Una promesa que finaliza cuando se elimina la reserva.
   * @throws {AppError} Si la reserva no existe.
   */
  async delete(id: number) {
    const reservation = await this.reservationRepository.findRawById(id);

    if (!reservation) {
      throw new AppError(404, "Reservation not found");
    }

    await this.reservationRepository.delete(reservation);
  }

  /**
   * Comprueba que una reserva tenga espacio y fecha.
   *
   * @param data Datos que se validarán.
   * @throws {AppError} Si falta un campo obligatorio.
   */
  private validateInput(data: CreateReservationDto) {
    if (!data.workspaceId || !data.reservationDate) {
      throw new AppError(400, "workspaceId and reservationDate are required");
    }
  }

  /**
   * Comprueba que el espacio exista, esté disponible y no esté ocupado en la fecha.
   *
   * @param workspaceId Identificador del espacio.
   * @param reservationDate Fecha solicitada en formato ISO `YYYY-MM-DD`.
   * @returns Una promesa que finaliza cuando la disponibilidad queda validada.
   * @throws {AppError} Si el espacio no existe, no está disponible o ya está reservado.
   */
  private async validateWorkspaceAndAvailability(
    workspaceId: number,
    reservationDate: string
  ) {
    const workspace = await this.workspaceRepository.findById(workspaceId);

    if (!workspace) {
      throw new AppError(404, "Workspace not found");
    }

    if (!workspace.isAvailable) {
      throw new AppError(409, "Workspace is not available");
    }

    const duplicate = await this.reservationRepository.findByWorkspaceAndDate(
      workspaceId,
      reservationDate
    );

    if (duplicate) {
      throw new AppError(
        409,
        "Workspace already has a reservation for this date"
      );
    }
  }
}
