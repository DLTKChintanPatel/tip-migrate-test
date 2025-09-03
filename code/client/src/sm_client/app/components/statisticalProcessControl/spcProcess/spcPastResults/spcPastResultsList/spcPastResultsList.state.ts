// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { SpcPastResultsListComponent } from "./spcPastResultsList.component";

  name: "app.statisticalprocesscontrol.spcpastresults.spcpastresultslist";
  url: "/spcpastresultslist";
  component: SpcPastResultsListComponent
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcpastresultslist',
//   loadComponent: () => import('./spcpastresultslist.component').then(m => m.SpcPastResultsListComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcpastresultslist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcPastResultsList')]);