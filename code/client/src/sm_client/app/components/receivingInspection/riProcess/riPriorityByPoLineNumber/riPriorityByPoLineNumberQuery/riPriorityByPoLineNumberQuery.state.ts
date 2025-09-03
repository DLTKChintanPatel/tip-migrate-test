// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPoLineNumberQuery} from './riPriorityByPoLineNumberQuery.component';

  name: "app.riprioritybypolinenumber.riprioritybypolinenumberquery";
  url: "/riprioritybypolinenumberquery";
  component: RiPriorityByPoLineNumberQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypolinenumberquery',
//   loadComponent: () => import('./riprioritybypolinenumberquery.component').then(m => m.RiPriorityByPoLineNumberQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypolinenumberquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPoLineNumberQuery')]);