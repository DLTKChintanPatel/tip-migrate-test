// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.codemaintenance.tempemptycodemaintenance.tempemptycodemaintenancelist -> /tempemptycodemaintenancelist

import { Route } from '@angular/router';
import {TempEmptyCodeMaintenanceList} from './tempEmptyCodeMaintenanceList.component';

export const tempEmptyCodeMaintenanceListRoute: Route = { 
  path: "tempemptycodemaintenancelist",
  component: TempEmptyCodeMaintenanceList
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.codemaintenance.tempemptycodemaintenance.tempemptycodemaintenancelist
