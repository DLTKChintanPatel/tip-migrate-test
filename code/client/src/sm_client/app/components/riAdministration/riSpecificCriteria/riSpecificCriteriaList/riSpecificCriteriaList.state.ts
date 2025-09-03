// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSpecificCriteriaList} from './riSpecificCriteriaList.component';

  name: "app.rispecificcriteria.rispecificcriterialist";
  url: "/rispecificcriterialist";
  component: RiSpecificCriteriaList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rispecificcriterialist',
//   loadComponent: () => import('./rispecificcriterialist.component').then(m => m.RiSpecificCriteriaList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rispecificcriterialist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSpecificCriteriaList')]);