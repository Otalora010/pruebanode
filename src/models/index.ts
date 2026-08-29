import { User } from "./User";
import { Workspace } from "./Workspace";
import { Reservation } from "./Reservation";

User.hasMany(Reservation, {
  foreignKey: "userId",
  as: "reservations"
});

Reservation.belongsTo(User, {
  foreignKey: "userId",
  as: "user"
});

Workspace.hasMany(Reservation, {
  foreignKey: "workspaceId",
  as: "reservations"
});

Reservation.belongsTo(Workspace, {
  foreignKey: "workspaceId",
  as: "workspace"
});

export { User, Workspace, Reservation };
