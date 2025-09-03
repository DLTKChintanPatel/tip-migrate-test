// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPartNumber} from './riPriorityByPartNumber.component';

  name: "app.riprioritybypartnumber";
  url: "/riprioritybypartnumber";
  component: RiPriorityByPartNumber,
  abstract: true
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypartnumber',
//   loadComponent: () => import('./riprioritybypartnumber.component').then(m => m.RiPriorityByPartNumber),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypartnumber']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPartNumber')]);