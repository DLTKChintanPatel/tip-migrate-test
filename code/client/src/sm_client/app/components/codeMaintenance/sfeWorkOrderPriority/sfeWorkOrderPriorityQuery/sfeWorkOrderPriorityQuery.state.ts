// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SfeWorkOrderPriorityQuery} from './sfeWorkOrderPriorityQuery.component';

  name: "app.codemaintenance.sfeworkorderpriority.sfeworkorderpriorityquery";
  url: "/sfeworkorderpriorityquery";
  component: SfeWorkOrderPriorityQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'sfeworkorderpriorityquery',
//   loadComponent: () => import('./sfeworkorderpriorityquery.component').then(m => m.SfeWorkOrderPriorityQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/sfeworkorderpriorityquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('sfeWorkOrderPriorityQuery')]);