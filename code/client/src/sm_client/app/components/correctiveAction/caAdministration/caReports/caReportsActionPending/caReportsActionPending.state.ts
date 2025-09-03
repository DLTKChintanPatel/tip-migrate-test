// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaReportsActionPending} from './caReportsActionPending.component';

  name: "app.careports.careportsactionpending";
  url: "/careportsactionpending";
  component: CaReportsActionPending
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'careportsactionpending',
//   loadComponent: () => import('./careportsactionpending.component').then(m => m.CaReportsActionPending),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/careportsactionpending']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caReportsActionPending')]);