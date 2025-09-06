// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SnReports} from './snReports.component';

  name: "app.snreports",
  url: "/snreports",
  component: SnReports,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path])
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'snreports',
//   loadComponent: () => import('./snreports.component').then(m => m.SnReports),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/snreports'])
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('snReports')])