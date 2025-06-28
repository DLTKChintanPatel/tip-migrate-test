import { Ng2StateDeclaration } from "@uirouter/angular";
import { ServerLogMaintenance } from "./serverLogMaintenance.component";

export const serverLogMaintenanceState : Ng2StateDeclaration = {
    name: 'app.accesscontrol.serverlogmaintenance',
    url: '/serverlogmaintenance',
    component: ServerLogMaintenance,
}