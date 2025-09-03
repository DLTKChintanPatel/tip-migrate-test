// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
// 'use strict';

import { AcSecurityGroupNcTypeRelComponent } from "./acSecurityGroupNcTypeRel.component";

  name: "app.accesscontrol.acsecuritygroup.acsecuritygroupnctyperel";
  url: "/acsecuritygroupnctyperel";
  component: AcSecurityGroupNcTypeRelComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'acsecuritygroupnctyperel',
//   loadComponent: () => import('./acsecuritygroupnctyperel.component').then(m => m.AcSecurityGroupNcTypeRelComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/acsecuritygroupnctyperel']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('acSecurityGroupNcTypeRel')]);