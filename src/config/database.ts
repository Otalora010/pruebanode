import { Sequelize } from "sequelize";
import { env } from "./env";

/** Conexión compartida de Sequelize configurada para PostgreSQL. */
export const sequelize = new Sequelize(
  env.dbName,
  env.dbUser,
  env.dbPassword,
  {
    host: env.dbHost,
    port: env.dbPort,
    dialect: "postgres",
    logging: false
  }
);
