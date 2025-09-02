// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPoLineNumber} from './riPriorityByPoLineNumber.component';

  name: "app.riprioritybypolinenumber",
  url: "/riprioritybypolinenumber",
  component: RiPriorityByPoLineNumber,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypolinenumber',
//   loadComponent: () => import('./riprioritybypolinenumber.component').then(m => m.RiPriorityByPoLineNumber),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypolinenumber']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPoLineNumber')]);