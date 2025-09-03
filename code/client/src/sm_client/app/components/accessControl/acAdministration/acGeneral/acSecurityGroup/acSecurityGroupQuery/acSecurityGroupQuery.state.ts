// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AcSecurityGroupQueryComponent } from "./acSecurityGroupQuery.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygroupquery",
  url: "/acsecuritygroupquery",
  component: AcSecurityGroupQueryComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygroupquery',
//   loadComponent: () => import('./acsecuritygroupquery.component').then(m => m.AcSecurityGroupQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygroupquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupQuery')]);