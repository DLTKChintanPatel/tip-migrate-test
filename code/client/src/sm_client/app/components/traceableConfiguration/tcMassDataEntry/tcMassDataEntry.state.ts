// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { TcMassDataEntry } from "./tcMassDataEntry.component";

  name: "app.traceableconfiguration.tcmassdataentry";
  url: "/tcmassdataentry";
  component: TcMassDataEntry 

};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'tcmassdataentry',
//   loadComponent: () => import('./tcmassdataentry.component').then(m => m.TcMassDataEntry),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/tcmassdataentry'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('TcMassDataEntry')])