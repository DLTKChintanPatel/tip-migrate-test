// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';

import { AcSecurityGroupGtTypeRelComponent } from "./acSecurityGroupGtTypeRel.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygroupgttyperel";
  url: "/acsecuritygroupgttyperel";
  component: AcSecurityGroupGtTypeRelComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygroupgttyperel',
//   loadComponent: () => import('./acsecuritygroupgttyperel.component').then(m => m.AcSecurityGroupGtTypeRelComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygroupgttyperel']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupGtTypeRel')]);