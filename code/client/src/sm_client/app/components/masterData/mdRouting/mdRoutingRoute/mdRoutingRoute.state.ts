// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdRoutingRouteComponent } from "./mdRoutingRoute.component";

  name: "app.masterdata.mdrouting.mdroutingroute";
  url: "/mdroutingroute";
  component: MdRoutingRouteComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdroutingroute',
//   loadComponent: () => import('./mdroutingroute.component').then(m => m.MdRoutingRouteComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdroutingroute'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdRoutingRoute')])