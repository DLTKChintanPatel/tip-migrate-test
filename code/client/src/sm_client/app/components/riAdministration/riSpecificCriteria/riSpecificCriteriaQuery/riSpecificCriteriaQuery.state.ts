// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSpecificCriteriaQuery} from './riSpecificCriteriaQuery.component';

  name: "app.rispecificcriteria.rispecificcriteriaquery",
  url: "/rispecificcriteriaquery",
  component: RiSpecificCriteriaQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rispecificcriteriaquery',
//   loadComponent: () => import('./rispecificcriteriaquery.component').then(m => m.RiSpecificCriteriaQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rispecificcriteriaquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSpecificCriteriaQuery')]);