import {
  DataTypes,
  InferAttributes,
  InferCreationAttributes,
  Model,
  CreationOptional
} from "sequelize";
import { sequelize } from "../config/database";

/** Roles disponibles para autorización dentro de la API. */
export enum Role {
  ADMIN = "ADMIN",
  USER = "USER"
}

/** Entidad Sequelize que representa un usuario de la plataforma. */
export class User extends Model<
  InferAttributes<User>,
  InferCreationAttributes<User>
> {
  /** Identificador autoincremental. */
  declare id: CreationOptional<number>;
  /** Nombre visible. */
  declare name: string;
  /** Correo electrónico único. */
  declare email: string;
  /** Contraseña cifrada. */
  declare password: string;
  /** Rol usado para autorización. */
  declare role: Role;
  /** Fecha de creación administrada por Sequelize. */
  declare createdAt: CreationOptional<Date>;
  /** Fecha de última actualización administrada por Sequelize. */
  declare updatedAt: CreationOptional<Date>;
}

User.init(
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true
    },
    name: {
      type: DataTypes.STRING(100),
      allowNull: false
    },
    email: {
      type: DataTypes.STRING(150),
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM(...Object.values(Role)),
      allowNull: false
    },
    createdAt: DataTypes.DATE,
    updatedAt: DataTypes.DATE
  },
  {
    sequelize,
    tableName: "users"
  }
);
