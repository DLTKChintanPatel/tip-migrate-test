// MIGRATION: UI-Router state converted to Angular Router route
// Original UI-Router state: app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel -> /acsecuritygroupamtyperel

import { Route } from '@angular/router';
import { AcSecurityGroupAmTypeRelComponent } from "./acSecurityGroupAmTypeRel.component";

export const acSecurityGroupAmTypeRelRoute: Route = { 
  path: "acsecuritygroupamtyperel",
  component: AcSecurityGroupAmTypeRelComponent
};

// Migration completed: Converted from UI-Router Ng2StateDeclaration to Angular Router Route
// Original nested state: app.accesscontrol.acsecuritygroup.acsecuritygroupamtyperel
