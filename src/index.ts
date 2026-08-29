import { sequelize } from "./config/database";
import "./models";
import { env } from "./config/env";
import { app } from "./server";

/**
 * Conecta la base de datos, sincroniza los modelos e inicia el servidor HTTP.
 *
 * @returns Una promesa que finaliza después de iniciar el servidor o termina el proceso si falla.
 */
async function bootstrap() {
  try {
    await sequelize.authenticate();
    console.log("Database connection established");

    await sequelize.sync();
    console.log("Database models synchronized");

    app.listen(env.port, () => {
      console.log(`Server running on http://localhost:${env.port}`);
      console.log(
        `Swagger available on http://localhost:${env.port}/api/docs`
      );
    });
  } catch (error) {
    console.error("Application startup failed", error);
    process.exit(1);
  }
}

bootstrap();
