// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AcSecurityGroupRskTypeRelComponent } from "./acSecurityGroupRskTypeRel.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygrouprsktyperel";
  url: "/acsecuritygrouprsktyperel";
  component: AcSecurityGroupRskTypeRelComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygrouprsktyperel',
//   loadComponent: () => import('./acsecuritygrouprsktyperel.component').then(m => m.AcSecurityGroupRskTypeRelComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygrouprsktyperel']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupRskTypeRel')]);