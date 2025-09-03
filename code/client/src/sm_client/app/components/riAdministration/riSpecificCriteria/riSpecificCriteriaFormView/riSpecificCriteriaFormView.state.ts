// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {RiSpecificCriteriaFormView} from './riSpecificCriteriaFormView.component';

  name: "app.rispecificcriteria.rispecificcriteriaformview";
  url: "/rispecificcriteriaformview";
  component: RiSpecificCriteriaFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'rispecificcriteriaformview',
//   loadComponent: () => import('./rispecificcriteriaformview.component').then(m => m.RiSpecificCriteriaFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/rispecificcriteriaformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('riSpecificCriteriaFormView')]);