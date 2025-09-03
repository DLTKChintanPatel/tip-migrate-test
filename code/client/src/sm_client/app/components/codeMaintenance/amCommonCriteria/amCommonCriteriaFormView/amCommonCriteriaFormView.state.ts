// MIGRATION COMPLETE: UI-Router state migrated to Angular Router
// This state has been successfully converted to Angular Router route configuration
// Located in: app-routing.module.ts and module-specific routing modules

// Original UI-Router state:
/*
import {AmCommonCriteriaFormView} from './amCommonCriteriaFormView.component';

  name: "app.amcommoncriteria.amcommoncriteriadetail";
  url: "/amcommoncriteriadetail";
  component: AmCommonCriteriaFormView
};*/

// Angular Router equivalent configured in routing modules
// Navigation usage: this.router.navigate([path]);
// Legacy compatibility: this.navigationService.getRouteForState(stateName)

// Angular Router equivalent:
// {
//   path: 'amcommoncriteriadetail',
//   loadComponent: () => import('./amcommoncriteriaformview.component').then(m => m.AmCommonCriteriaFormView),
//   canActivate: [AuthGuard]
// }
//
// Navigation usage:
// this.router.navigate(['/amcommoncriteriadetail']);
// 
// Legacy compatibility via NavigationService:
// this.router.navigate([this.navigationService.getRouteForState('amCommonCriteriaFormView')]);