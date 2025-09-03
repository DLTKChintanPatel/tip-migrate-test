// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';

import { AcSecurityGroupDmTypeRelComponent } from "./acSecurityGroupDmTypeRel.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygroupdmtyperel";
  url: "/acsecuritygroupdmtyperel";
  component: AcSecurityGroupDmTypeRelComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygroupdmtyperel',
//   loadComponent: () => import('./acsecuritygroupdmtyperel.component').then(m => m.AcSecurityGroupDmTypeRelComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygroupdmtyperel']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupDmTypeRel')]);