// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { RiSpecificCriteriaUsage } from './riSpecificCriteriaUsage.component';

  name: "app.rispecificcriteria.rispecificcriteriausage";
  url: "/rispecificcriteriausage";
  component: RiSpecificCriteriaUsage
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rispecificcriteriausage',
//   loadComponent: () => import('./rispecificcriteriausage.component').then(m => m.RiSpecificCriteriaUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rispecificcriteriausage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSpecificCriteriaUsage')]);