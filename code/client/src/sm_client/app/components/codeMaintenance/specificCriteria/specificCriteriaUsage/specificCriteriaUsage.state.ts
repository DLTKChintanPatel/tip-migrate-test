// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import { SpecificCriteriaUsage } from './specificCriteriaUsage.component';

  name: "app.specificcriteria.specificcriteriausage",
  url: "/specificcriteriausage",
  component: SpecificCriteriaUsage
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificcriteriausage',
//   loadComponent: () => import('./specificcriteriausage.component').then(m => m.SpecificCriteriaUsage),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificcriteriausage']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificCriteriaUsage')]);