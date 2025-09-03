// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AcSecurityGroupLoginIdComponent } from "./acSecurityGroupLoginId.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygrouploginid",
  url: "/acsecuritygrouploginid",
  component: AcSecurityGroupLoginIdComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygrouploginid',
//   loadComponent: () => import('./acsecuritygrouploginid.component').then(m => m.AcSecurityGroupLoginIdComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygrouploginid']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupLoginId')]);