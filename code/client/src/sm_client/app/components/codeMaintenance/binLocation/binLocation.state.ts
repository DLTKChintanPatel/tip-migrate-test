// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
'use strict';
import { BinLocation } from './binLocation.component'

  name: "app.codemaintenance.binlocation";
  url: "/binlocation";
  component: BinLocation,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'binlocation',
//   loadComponent: () => import('./binlocation.component').then(m => m.BinLocation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/binlocation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('binLocation')]);