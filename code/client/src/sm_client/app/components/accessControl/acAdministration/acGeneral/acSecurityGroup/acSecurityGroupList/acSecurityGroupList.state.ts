// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { AcSecurityGroupListComponent } from "./acSecurityGroupList.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygrouplist";
  url: "/acsecuritygrouplist";
  component: AcSecurityGroupListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygrouplist',
//   loadComponent: () => import('./acsecuritygrouplist.component').then(m => m.AcSecurityGroupListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygrouplist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupList')]);