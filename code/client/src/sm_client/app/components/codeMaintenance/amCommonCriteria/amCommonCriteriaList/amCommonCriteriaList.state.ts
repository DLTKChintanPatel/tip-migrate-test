// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmCommonCriteriaList} from './amCommonCriteriaList.component';

  name: "app.amcommoncriteria.amcommoncriterialist";
  url: "/amcommoncriterialist";
  component: AmCommonCriteriaList
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoncriterialist',
//   loadComponent: () => import('./amcommoncriterialist.component').then(m => m.AmCommonCriteriaList),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoncriterialist']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amCommonCriteriaList')]);