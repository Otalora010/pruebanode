import { NextFunction, Request, Response } from "express";
import { CreateReservationDto } from "../dtos/reservation/CreateReservationDto";
import { UpdateReservationDto } from "../dtos/reservation/UpdateReservationDto";
import { AppError } from "../errors/AppError";
import * as reservationService from "../services/ReservationService";

/**
 * Crea una reserva para el usuario autenticado.
 *
 * @param req Solicitud autenticada con los datos de la reserva.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function createReservation(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Authentication required");
    }

    const data: CreateReservationDto = req.body;
    const reservation = await reservationService.createReservation(
      req.user.id,
      data
    );

    res.status(201).json(reservation);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con todas las reservas.
 *
 * @param _req Solicitud HTTP no utilizada.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findAllReservations(
  _req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const reservations = await reservationService.findAllReservations();
    res.status(200).json(reservations);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con las reservas del usuario autenticado.
 *
 * @param req Solicitud que contiene la identidad del usuario.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findMyReservations(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    if (!req.user) {
      throw new AppError(401, "Authentication required");
    }

    const reservations = await reservationService.findMyReservations(
      req.user.id
    );
    res.status(200).json(reservations);
  } catch (error) {
    next(error);
  }
}

/**
 * Responde con la reserva indicada por el parámetro `id`.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function findReservationById(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const reservation = await reservationService.findReservationById(
      Number(req.params.id)
    );
    res.status(200).json(reservation);
  } catch (error) {
    next(error);
  }
}

/**
 * Actualiza la reserva indicada por el parámetro `id`.
 *
 * @param req Solicitud con el identificador y los campos que cambiarán.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function updateReservation(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    const data: UpdateReservationDto = req.body;
    const reservation = await reservationService.updateReservation(
      Number(req.params.id),
      data
    );
    res.status(200).json(reservation);
  } catch (error) {
    next(error);
  }
}

/**
 * Elimina la reserva indicada y responde sin contenido.
 *
 * @param req Solicitud que contiene el identificador en la ruta.
 * @param res Respuesta HTTP.
 * @param next Función que recibe los errores de la operación.
 */
export async function deleteReservation(
  req: Request,
  res: Response,
  next: NextFunction
) {
  try {
    await reservationService.deleteReservation(Number(req.params.id));
    res.status(204).send();
  } catch (error) {
    next(error);
  }
}
