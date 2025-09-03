// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {Repair} from './repair.component';

  name: "app.codemaintenance.repair";
  url: "/repair";
  component: Repair,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'repair',
//   loadComponent: () => import('./repair.component').then(m => m.Repair),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/repair'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('repair')])