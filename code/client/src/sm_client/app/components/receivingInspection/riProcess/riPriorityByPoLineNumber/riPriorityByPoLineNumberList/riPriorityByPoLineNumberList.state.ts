// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiPriorityByPoLineNumberList} from './riPriorityByPoLineNumberList.component';

  name: "app.riprioritybypolinenumber.riprioritybypolinenumberlist";
  url: "/riprioritybypolinenumberlist";
  component: RiPriorityByPoLineNumberList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'riprioritybypolinenumberlist',
//   loadComponent: () => import('./riprioritybypolinenumberlist.component').then(m => m.RiPriorityByPoLineNumberList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/riprioritybypolinenumberlist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riPriorityByPoLineNumberList')]);