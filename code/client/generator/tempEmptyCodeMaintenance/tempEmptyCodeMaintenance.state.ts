// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.codemaintenance.tempemptycodemaintenance -> /tempemptycodemaintenance

import { Route } from '@angular/router';
import {TempEmptyCodeMaintenance} from './tempEmptyCodeMaintenance.component';

export const tempEmptyCodeMaintenanceRoute: Route = { 
  path: "tempemptycodemaintenance",
  component: TempEmptyCodeMaintenance,
  children: [] // Parent route for child routes
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Note: abstract: true converted to parent route with children array
