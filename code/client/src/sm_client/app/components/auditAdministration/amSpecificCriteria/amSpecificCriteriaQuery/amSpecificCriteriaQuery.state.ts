// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmSpecificCriteriaQuery} from './amSpecificCriteriaQuery.component';

  name: "app.amspecificcriteria.amspecificcriteriaquery",
  url: "/amspecificcriteriaquery",
  component: AmSpecificCriteriaQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amspecificcriteriaquery',
//   loadComponent: () => import('./amspecificcriteriaquery.component').then(m => m.AmSpecificCriteriaQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amspecificcriteriaquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amSpecificCriteriaQuery')]);