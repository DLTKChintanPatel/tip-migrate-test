// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';

import { SpcPastResultsQueryComponent } from "./spcPastResultsQuery.component";

  name: "app.statisticalprocesscontrol.spcpastresults.spcpastresultsquery",
  url: "/spcpastresultsquery",
  component: SpcPastResultsQueryComponent,
  params: {
      "sessionSn": null,
  }   
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'spcpastresultsquery',
//   loadComponent: () => import('./spcpastresultsquery.component').then(m => m.SpcPastResultsQueryComponent),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/spcpastresultsquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('spcPastResultsQuery')]);