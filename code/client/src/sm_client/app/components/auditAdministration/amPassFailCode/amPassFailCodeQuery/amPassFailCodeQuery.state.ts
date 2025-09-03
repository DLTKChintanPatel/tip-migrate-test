// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmPassFailCodeQuery} from './amPassFailCodeQuery.component';

  name: "app.ampassfailcode.ampassfailcodequery",
  url: "/ampassfailcodequery",
  component: AmPassFailCodeQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'ampassfailcodequery',
//   loadComponent: () => import('./ampassfailcodequery.component').then(m => m.AmPassFailCodeQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/ampassfailcodequery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amPassFailCodeQuery')]);