// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPartNumberQuery} from './riPriorityByPartNumberQuery.component';

  name: "app.riprioritybypartnumber.riprioritybypartnumberquery",
  url: "/riprioritybypartnumberquery",
  component: RiPriorityByPartNumberQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypartnumberquery',
//   loadComponent: () => import('./riprioritybypartnumberquery.component').then(m => m.RiPriorityByPartNumberQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypartnumberquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPartNumberQuery')]);