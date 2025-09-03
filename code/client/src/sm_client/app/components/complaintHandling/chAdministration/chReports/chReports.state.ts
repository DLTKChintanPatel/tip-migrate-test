// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { ChReports } from "./chReports.component";

  name: "app.chreports",
  url: "/chreports",
  component: ChReports,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'chreports',
//   loadComponent: () => import('./chreports.component').then(m => m.ChReports),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/chreports']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('chReports')]);