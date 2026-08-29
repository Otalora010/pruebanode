import bcrypt from "bcryptjs";
import { sequelize } from "../config/database";
import { Role } from "../models/User";
import { User, Workspace } from "../models";

/**
 * Inserta usuarios de demostración y espacios iniciales de forma idempotente.
 *
 * @returns Una promesa que finaliza después de cerrar la conexión a la base de datos.
 */
async function runSeeder() {
  try {
    await sequelize.authenticate();
    await sequelize.sync();

    const adminPassword = await bcrypt.hash("Admin123*", 10);
    const userPassword = await bcrypt.hash("User123*", 10);

    await User.findOrCreate({
      where: { email: "admin@demo.com" },
      defaults: {
        name: "Demo Admin",
        email: "admin@demo.com",
        password: adminPassword,
        role: Role.ADMIN
      }
    });

    await User.findOrCreate({
      where: { email: "user@demo.com" },
      defaults: {
        name: "Demo User",
        email: "user@demo.com",
        password: userPassword,
        role: Role.USER
      }
    });

    const workspaces = [
      {
        name: "Sala Norte",
        location: "Piso 1",
        capacity: 4,
        isAvailable: true
      },
      {
        name: "Sala Central",
        location: "Piso 2",
        capacity: 8,
        isAvailable: true
      },
      {
        name: "Sala Ejecutiva",
        location: "Piso 3",
        capacity: 12,
        isAvailable: true
      }
    ];

    for (const workspace of workspaces) {
      await Workspace.findOrCreate({
        where: {
          name: workspace.name,
          location: workspace.location
        },
        defaults: workspace
      });
    }

    console.log("Seeder completed");
  } catch (error) {
    console.error("Seeder failed", error);
    process.exitCode = 1;
  } finally {
    await sequelize.close();
  }
}

runSeeder();
