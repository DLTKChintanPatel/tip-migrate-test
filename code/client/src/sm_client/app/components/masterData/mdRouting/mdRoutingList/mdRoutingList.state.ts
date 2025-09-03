// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { MdRoutingListComponent } from "./mdRoutingList.component";

  name: "app.masterdata.mdrouting.mdroutinglist";
  url: "/mdroutinglist";
  component: MdRoutingListComponent
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'mdroutinglist',
//   loadComponent: () => import('./mdroutinglist.component').then(m => m.MdRoutingListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/mdroutinglist'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('mdRoutingList')])