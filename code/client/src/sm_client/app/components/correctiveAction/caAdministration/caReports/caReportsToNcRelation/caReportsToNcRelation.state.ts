// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {CaReportsToNcRelation} from './caReportsToNcRelation.component';

  name: "app.careports.careportstoncrelation",
  url: "/careportstoncrelation",
  component: CaReportsToNcRelation
};
*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'careportstoncrelation',
//   loadComponent: () => import('./careportstoncrelation.component').then(m => m.CaReportsToNcRelation),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/careportstoncrelation']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('caReportsToNcRelation')]);