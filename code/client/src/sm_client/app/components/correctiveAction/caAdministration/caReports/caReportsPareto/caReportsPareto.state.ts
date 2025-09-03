// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaReportsPareto} from './caReportsPareto.component';

  name: "app.careports.careportspareto",
  url: "/careportspareto",
  component: CaReportsPareto
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'careportspareto',
//   loadComponent: () => import('./careportspareto.component').then(m => m.CaReportsPareto),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/careportspareto']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caReportsPareto')]);