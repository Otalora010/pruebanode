/** Error esperado de la aplicación que incluye el estado HTTP de respuesta. */
export class AppError extends Error {
  /**
   * Crea un error controlado de la API.
   *
   * @param statusCode Código de estado HTTP que debe devolver el middleware.
   * @param message Mensaje seguro que se enviará al cliente.
   */
  constructor(
    public readonly statusCode: number,
    message: string
  ) {
    super(message);
    this.name = "AppError";
  }
}
