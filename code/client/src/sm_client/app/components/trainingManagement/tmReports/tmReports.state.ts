// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router, state:
/*
import {TmReports} from './tmReports.component';

  name: "app.trainingmanagement.tmreports",
  url: "/tmreports",
  component: TmReports,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//  , path: 'tmreports',
//   loadComponent: () => import('./tmreports.component').then(m => m.TmReports),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage: // this.router.navigate(['/tmreports']);
// 
// Legacy compatibility via, NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('tmReports')]);