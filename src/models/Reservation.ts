import {
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  CreationOptional
} from "sequelize";
import { sequelize } from "../config/database";

/** Entidad Sequelize que relaciona un usuario, un espacio y una fecha. */
export class Reservation extends Model<
  InferAttributes<Reservation>,
  InferCreationAttributes<Reservation>
> {
  /** Identificador autoincremental. */
  declare id: CreationOptional<number>;
  /** Identificador del usuario que hizo la reserva. */
  declare userId: number;
  /** Identificador del espacio reservado. */
  declare workspaceId: number;
  /** Fecha reservada en formato ISO `YYYY-MM-DD`. */
  declare reservationDate: string;
  /** Fecha de creación administrada por Sequelize. */
  declare createdAt: CreationOptional<Date>;
  /** Fecha de última actualización administrada por Sequelize. */
  declare updatedAt: CreationOptional<Date>;
}

Reservation.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    workspaceId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    reservationDate: {
      type: DataTypes.DATEONLY,
      allowNull: false
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: "reservations",
    indexes: [
      {
        unique: true,
        fields: ["workspaceId", "reservationDate"],
        name: "unique_workspace_reservation_date"
      }
    ]
  }
);
