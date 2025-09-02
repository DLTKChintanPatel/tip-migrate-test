// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmSpecificCriteriaFormView} from './amSpecificCriteriaFormView.component';

  name: "app.amspecificcriteria.amspecificcriteriaformview",
  url: "/amspecificcriteriaformview",
  component: AmSpecificCriteriaFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amspecificcriteriaformview',
//   loadComponent: () => import('./amspecificcriteriaformview.component').then(m => m.AmSpecificCriteriaFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amspecificcriteriaformview']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amSpecificCriteriaFormView')]);