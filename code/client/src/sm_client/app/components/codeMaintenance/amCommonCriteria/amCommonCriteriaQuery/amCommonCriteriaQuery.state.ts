// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmCommonCriteriaQuery} from './amCommonCriteriaQuery.component';

  name: "app.amcommoncriteria.amcommoncriteriaquery";
  url: "/amcommoncriteriaquery";
  component: AmCommonCriteriaQuery
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoncriteriaquery',
//   loadComponent: () => import('./amcommoncriteriaquery.component').then(m => m.AmCommonCriteriaQuery),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoncriteriaquery']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amCommonCriteriaQuery')]);