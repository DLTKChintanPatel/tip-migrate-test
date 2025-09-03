// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {SpecificCriteriaQuery} from './specificCriteriaQuery.component';

  name: "app.specificcriteria.specificcriteriaquery";
  url: "/specificcriteriaquery";
  component: SpecificCriteriaQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'specificcriteriaquery',
//   loadComponent: () => import('./specificcriteriaquery.component').then(m => m.SpecificCriteriaQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/specificcriteriaquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('specificCriteriaQuery')]);