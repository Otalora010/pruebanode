/**
 * Error controlado de la aplicación.
 * Representa fallos esperados de negocio (400,401,403,404,409) con un
 * `statusCode` que `errorMiddleware` traduce a respuesta HTTP. Usar esta clase
 * evita exponer stack traces y mantiene mensajes seguros para el cliente.
 */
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
