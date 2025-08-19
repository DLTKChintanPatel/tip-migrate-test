// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.accesscontrol.acsecuritygroup -> /acsecuritygroup

import { Route } from '@angular/router';
import { AcSecurityGroupComponent } from "./acSecurityGroup.component";

export const acSecurityGroupRoute: Route = { 
  path: "acsecuritygroup",
  component: AcSecurityGroupComponent
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.accesscontrol.acsecuritygroup
