import {
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  CreationOptional
} from "sequelize";
import { sequelize } from "../config/database";

/** Entidad Sequelize que representa un espacio que puede reservarse. */
export class Workspace extends Model<
  InferAttributes<Workspace>,
  InferCreationAttributes<Workspace>
> {
  /** Identificador autoincremental. */
  declare id: CreationOptional<number>;
  /** Nombre descriptivo del espacio. */
  declare name: string;
  /** Ubicación física. */
  declare location: string;
  /** Número máximo de personas admitidas. */
  declare capacity: number;
  /** Indica si actualmente se permiten reservas. */
  declare isAvailable: CreationOptional<boolean>;
  /** Fecha de creación administrada por Sequelize. */
  declare createdAt: CreationOptional<Date>;
  /** Fecha de última actualización administrada por Sequelize. */
  declare updatedAt: CreationOptional<Date>;
}

Workspace.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(120),
      allowNull: false
    },
    location: {
      type: DataTypes.STRING(200),
      allowNull: false
    },
    capacity: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    isAvailable: {
      type: DataTypes.BOOLEAN,
      allowNull: false,
      defaultValue: true
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: "workspaces"
  }
);
